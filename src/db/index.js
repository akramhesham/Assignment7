const {connectDB,sequelize}=require('./connection.js')
const {User,Post,Comment}=require('./models')

module.exports={connectDB,sequelize,User,Post,Comment}