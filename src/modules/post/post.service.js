const { where } = require("sequelize");
const { Post, User, Comment } = require("../../db");
const { raw } = require("express");

const postCreate = async (data) => {
    const details = await Post.create(data);
    return details;
}
const isExist = async (data) => {
    const isExist = await User.findByPk(data);
    if (!isExist) {
        return false;
    }
    return true;
}
const isPostIdExist = async (id) => {
    const isExist = await Post.findByPk(id);
    if (!isExist) {
        return false;
    }
    return true;
}
const getPostData = async (data) => {
    const postDetails = Post.findByPk(data);
    return postDetails;
}
const UserAuthorizeId = async (userId, UserPostId) => {
    if (userId != UserPostId) {
        return false;
    } else {
        return true;
    }
}
const deletePost = async (condition) => {
    const postDeleted = await Post.destroy({ where: condition });
    if (postDeleted == 0) {
        throw new Error('post not found', { cause: 404 })
    }
    return true
}
const getAllPosts = async () => {
    const postDetails = await Post.findAll({ raw: true, attributes: ["id", "title", "UserId"] });
    if (!postDetails) {
        return false;
    } else {
        return postDetails;
    }
}
const getUserDetails=async(usersId)=>{
    const usersDetails=await User.findByPk(usersId,{raw:true,attributes:["id","name"]});
    if(!usersDetails){
        return false;
    }else{
        return usersDetails;
    }  
}
const getCommentDetails=async(usersId)=>{
    const commentsDetails=await Comment.findAll({where:{UserId:usersId},raw:true,attributes:["id","content"]});
    if(!commentsDetails){
        return false;
    }else{
        return commentsDetails;
    }
}
const getAllPostsCount=async(userId)=>{
    const {count}=await Post.findAndCountAll({where:{UserId:userId},raw:true});
    if(count==0){
        return false;
    }else{
        return count;
    }

}
module.exports = { postCreate, isExist, isPostIdExist, getPostData, UserAuthorizeId, deletePost, getAllPosts, getUserDetails, getCommentDetails, getAllPostsCount}