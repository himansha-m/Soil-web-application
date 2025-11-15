
const customer = require("./customer");
const product = require("./product");
const cart = require("./cart");

module.exports = (sequelize, DataTypes) =>
  sequelize.define("summary", {
    summary_id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    cart_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
            References:{
                Model: cart.cart,
                key: 'cart_id'
            }
        },
      
  });