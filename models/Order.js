const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');
const Item = require('./Item');

const Order = sequelize.define('Order', {
  orderId: { type: DataTypes.STRING, primaryKey: true },
  value: { type: DataTypes.INTEGER, allowNull: false },
  creationDate: { type: DataTypes.DATE, allowNull: false },
});

Order.hasMany(Item, { foreignKey: 'orderId', sourceKey: 'orderId', onDelete: 'CASCADE' });
Item.belongsTo(Order, { foreignKey: 'orderId', targetKey: 'orderId' });

module.exports = Order;