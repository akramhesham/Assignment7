const {DataTypes}=require('sequelize')
const {sequelize}=require('../connection.js')
const {Post}=require('./posts.model.js')
const {User}=require('./users.model.js')

const Comment=sequelize.define(
    'Comment',{
        content:{
            type:DataTypes.STRING
        }
    }
)
Comment.belongsTo(Post);
Post.hasMany(Comment);
Comment.belongsTo(User);
User.hasMany(Comment);
module.exports={Comment}