module.exports = (sequelize, DataTypes) =>
  sequelize.define("product", {
    product_id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },

    price: {
        type: DataTypes.INTEGER,
        allowNull: false
      },

    amount: {
       type: DataTypes.FLOAT,
       allowNull: false
    },

     imageId: {
       type: DataTypes.STRING(1500),
       allowNull: false
     },

    ProductName: {
        type: DataTypes.STRING(150),
        allowNull: false
    },
    

    Description: {
        type: DataTypes.STRING(1500),
        allowNull: false
    },


    isVegetable: {
      type: DataTypes.BOOLEAN,
      allowNull: false
    },

    isFruits: {
      type: DataTypes.BOOLEAN,
      allowNull: false
    },

    isOrganicDrinks: {
      type: DataTypes.BOOLEAN,
      allowNull: false
    },

    isDairyProducts: {
        type: DataTypes.BOOLEAN,
        allowNull: false
    },

    isOffer: {
        type: DataTypes.BOOLEAN,
        allowNull: false
    },

  },{
    // Don't add the timestamp attributes (updatedAt, createdAt).
    timestamps: false
  });
