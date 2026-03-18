const { DataTypes } = require('sequelize')
const { sequelize } = require('../connection.js')

const User = sequelize.define(
    'User', {
    name: {
        type: DataTypes.STRING,
        validate: {
            min: 2
        }
    },
    email: {
        type: DataTypes.STRING,
        unique: true,
        allowNull: false,
        validate: {
            notEmpty: {
                msg: 'Email field cannot be empty'
            },
            isEmail:{
                msg: 'please provide a valid email address'
            }
        }
        
    },
    password: {
        type: DataTypes.STRING,
        validate: {
            min: 7
        }
    },
    role: {
        type: DataTypes.ENUM('user', 'admin')
    }
})
module.exports = { User }