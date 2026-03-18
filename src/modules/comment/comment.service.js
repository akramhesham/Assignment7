const { Comment, User, Post } = require("../../db");
const { Op } = require('sequelize')
const createComments = async (body) => {
    const data = await Comment.bulkCreate(body);
    return data;
}
const CommentExist = async (commentId) => {
    const isExist = await Comment.findByPk(commentId);
    if (!isExist) {
        return false;
    } else {
        return true;
    }
}
const getCommentData = async (commentId) => {
    const data = Comment.findByPk(commentId, { raw: true });
    return data;
}
const UserAuthorizeId = async (UserId, UserCommentId) => {
    if (UserId != UserCommentId) {
        return false;
    } else {
        return true;
    }
}
const isExist = async (content) => {
    const data = await Comment.findOrCreate({ where: content, raw: true });
    if (!data) {
        return false;
    } else {
        return data;
    }
}
const existComment = async (word) => {
    const countExist = await Comment.findAndCountAll({
        where: {
            content: {
                [Op.like]: `%${word}%`
            }
        }, raw: true
    });
    if (countExist.count == 0) {
        throw new Error('no comments found', { cause: 404 })
    } else {
        return countExist;
    }
}
const findComments = async (id) => {
    const getComments = await Comment.findAll({ where: { PostId: id }, attributes: ["id", "content", "createdAt"], limit: 3, raw: true });
    if (!getComments == 0) {
        return false;
    } else {
        return getComments;
    }
}
const getDetails = async (id) => {
    const detailComments = await Comment.findByPk(id);
    if (!detailComments) {
        return false;
    } else {
        return detailComments;
    }
}
const getUserData = async (id) => {
    const detailsUser = await User.findOne({where:{id},raw:true,attributes:["id","name","email"]});
    if (!detailsUser) {
        return false;
    } else {
        return detailsUser;
    }
}
const getPostData = async (id) => {
    const detailsPost = await Post.findOne({where:{id},raw:true,attributes:["id","title","content"]});
    if (!detailsPost) {
        return false;
    } else {
        return detailsPost;
    }
}
module.exports = { createComments, CommentExist, getCommentData, UserAuthorizeId, isExist, existComment, findComments, getDetails, getUserData, getPostData }