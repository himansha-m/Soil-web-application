const { Model } = require("sequelize");
const { Sequelize, DataTypes } = require("sequelize");
const product = require("./product");
const customer = require("./customer");

const db = {
    Op: Sequelize.Op
  };

module.exports = (sequelize, DataTypes) =>
  sequelize.define("cart", {
    cart_id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    session_id: {
      type: DataTypes.STRING(40),
      allowNull: false
    },
    product_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      References:{
        Model: db.product,
        key: 'product_id'
      }
    },
    customer_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      References:{
        Model: db.customer,
        key: 'customer_id'
      }
    },

    itemName: {
      type: DataTypes.STRING(40),
      allowNull: true
    },
    itemPrice: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    quantity: {
      type: DataTypes.INTEGER,
      allowNull: true
    },

}); 

    