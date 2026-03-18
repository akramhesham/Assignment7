const { Router } = require('express');
const { createComments, getCommentData, CommentExist, UserAuthorizeId, isExist, existComment, findComments, getDetails, getUserData, getPostData } = require('./comment.service');

const router = Router();
router.post('/', async (req, res, next) => {
    try {
        const commentsCreated = await createComments(req.body.comments);
        return res.status(200).json({ message: "comments created", success: true })
    } catch (error) {
        return res.status(error.cause || 500).json({ message: error.message, success: false })
    }
})
router.patch('/:commentId', async (req, res, next) => {
    try {
        const isCommentExist = await CommentExist(req.params.commentId);
        if (!isCommentExist) {
            throw new Error('comment not found.', { cause: 404 });
        } else {
            const { UserId } = await getCommentData(req.params.commentId);
            const isAuthorized = await UserAuthorizeId(req.body.UserId, UserId)
            if (!isAuthorized) {
                throw new Error('You arenot authorized to update this comment.', { cause: 404 })
            } else {
                return res.status(200).json({ message: 'comment updated', success: true })
            }
        }
    } catch (error) {
        return res.status(error.cause || 500).json({ message: error.message, success: false })
    }
})
router.post('/find-or-create', async(req, res, next) => {
    try {
        const checkExistComment =await isExist(req.body);
        if(!checkExistComment){
         return res.status(200).json({message:{"comment":checkExistComment}})
        }
        return res.status(200).json({message:{"comment":checkExistComment}})
    } catch (error) {
        return res.status(error.cause||500).json({message:error.message,success:false})
    }
})
router.get('/search',async(req,res,next)=>{
    try {
        const countExistComment=await existComment(req.query.word);
        if(!countExistComment){
            return res.status(404).json({message:'no comments found'});
        }else{
            return res.status(200).json({message:countExistComment,success:true})
        }
    } catch (error) {
        return res.status(error.cause||500).json({message:error.message,success:false})
    }
})
router.get('/newest/:postId',async(req,res,next)=>{
    try {
        const findThreeComments=await findComments(req.params.postId);
        if(!findThreeComments){
            return res.status(404).json({message:'comments not found',success:false});
        }else{
            return res.status(200).json({message:findThreeComments,success:true});
        }
    } catch (error) {
        return res.status(error.cause||500).json({message:error.message,success:false})
    }
})
router.get('/details/:id',async(req,res,next)=>{
    try {
        const getCommentDetails=await getDetails(req.params.id);
        if(!getCommentDetails){
            return res.status(404).json({message:'no comment found',success:false})
        }else{
        const {id,content,PostId,UserId}=getCommentDetails;
        const getUserDetails=await getUserData(UserId);
        const getPostDetails=await getPostData(PostId);
        return res.status(200).json({message:{"id":id,"content":content,"user":getUserDetails,"post":getPostDetails},success:true})
        }
    } catch (error) {
        console.log(error.stack)
        return res.status(error.cause||500).json({message:error.message,success:false})
    }
})
module.exports = { commentRouter: router }