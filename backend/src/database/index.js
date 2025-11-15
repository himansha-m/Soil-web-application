const { Sequelize, DataTypes } = require("sequelize");
const config = require("./config.js");
const products = require("./models/product.js");


const db = {
  Op: Sequelize.Op
};

// Create Sequelize.
db.sequelize = new Sequelize(config.DB, config.USER, config.PASSWORD, {
  host: config.HOST,
  dialect: config.DIALECT
});

// Include models.
db.customer = require("./models/customer.js")(db.sequelize, DataTypes);
db.cart = require("./models/cart.js")(db.sequelize, DataTypes);
db.product = require("./models/product.js")(db.sequelize, DataTypes);
db.review = require("./models/Review.js")(db.sequelize, DataTypes); 
db.followers = require("./models/followers.js")(db.sequelize, DataTypes);
db.summary = require("./models/summary.js")(db.sequelize, DataTypes);

// Include associations.
db.customer.belongsToMany(db.product, { through: 'cart', foreignKey: 'customer_id' });
db.product.belongsToMany(db.customer, { through: 'cart', foreignKey: 'product_id' });
db.product.hasMany(db.review, { foreignKey: 'product_id' });
db.customer.hasMany(db.review, { foreignKey: 'customer_id' });
db.review.belongsTo(db.product, { foreignKey: 'product_id' });
db.review.belongsTo(db.customer, { foreignKey: 'customer_id' });
db.summary.belongsTo(db.customer, { foreignKey: 'customer_id' });
db.summary.belongsTo(db.cart, { foreignKey: 'cart_id' });
db.cart.hasMany(db.summary, { foreignKey: 'cart_id' });



// Define self-referential association with alias
db.customer.belongsToMany(db.customer, {
  through: 'followers',
  as: 'followYou',
  foreignKey: 'customer_id'
});
db.customer.belongsToMany(db.customer, {
  through: 'followers',
  as: 'following',
  foreignKey: 'follower_id'
});



// Include a sync option with seed data logic included.
db.sync = async () => {
  // Sync schema.
  await db.sequelize.sync();

  // Can sync with force if the schema has become out of date - note that syncing with force is a destructive operation.
  // await db.sequelize.sync({ force: true });
  
  await seedData();
};

async function seedData() {
  const count = await db.customer.count();

  // Only seed data if necessary.
  if(count > 0)
    return;

 //await db.customer.create({ first_name: "Shekhar", last_name : "Kalra" , email: "email@gmail.com", password: "password" });
//   await db.customer.create({ first_name: "Matthew", last_name : "Bolger" });
}

module.exports = db;
