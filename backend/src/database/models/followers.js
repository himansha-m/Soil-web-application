const { followers } = require("..");
const customer = require("./customer");

module.exports = (sequelize, DataTypes) =>
sequelize.define("followers", {
    followers_customer_id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    follower_id: {
        type: DataTypes.INTEGER,
        References:{
            Model: customer.customer,
            key: 'customer_id'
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
    followStatus: {
        type: DataTypes.BOOLEAN,
        allowNull: false
    } 
    //Adding tes6t
});