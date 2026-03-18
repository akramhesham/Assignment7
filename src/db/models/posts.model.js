const {DataTypes}=require('sequelize')
const {sequelize}=require('../connection.js')
const {User}=require('./users.model.js')
const Post=sequelize.define(
    'Post',{
        title:{
          type:DataTypes.STRING
        },
        content:{
          type:DataTypes.TEXT
        }
    },{
        paranoid:true
    }
)
Post.belongsTo(User);
User.hasMany(Post);
module.exports={Post}