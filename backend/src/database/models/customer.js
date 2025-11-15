// import { Cart } from './cart';
const { Model } = require("sequelize");
const { sequelize, product } = require("..");
const cart = require("./cart");
// const customer = require("./customer");
const products = require("./product");

module.exports = (sequelize, DataTypes) =>
  sequelize.define("customer", {
    customer_id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    first_name: {
      type: DataTypes.STRING(40),
      allowNull: false
    },
    last_name: {
      type: DataTypes.STRING(40),
      allowNull: false
    },
    email: {
      type: DataTypes.STRING(40),
      allowNull: false,
      unique: true
    },
    password: {
      type: DataTypes.STRING(500),
      allowNull: false
    },
    join_date: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW
    },
    blocked: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    }
  },
  {
    // Don't add the timestamp attributes (updatedAt, createdAt).
    timestamps: false
  });



// Cart.belongsTo(Product, { foreignKey: 'product_id' });
// Product.hasMany(Cart, { foreignKey: 'product_id' });
// sequelize.sync().then(() => {
//   console.log('Database synced');
// });

