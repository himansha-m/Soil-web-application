const { Model } = require("sequelize");
const { Sequelize, DataTypes } = require("sequelize");
const product = require("./product");
const customer = require("./customer");


module.exports = (sequelize, DataTypes) =>
  sequelize.define("Review", {
    review_id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    product_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      References:{
        Model: product.product,
        key: 'product_id'
      }
    },
    customer_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      References:{
        Model: customer.customer,
        key: 'customer_id'
      }
    },
    customer_name: {
      type: DataTypes.STRING(40),
      allowNull: false
    },
    review: {
      type: DataTypes.STRING(1500),
      allowNull: false
    },
    rating: {
      type: DataTypes.INTEGER,
      allowNull: false
    }
  });