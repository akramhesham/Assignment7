const { Router } = require('express');
const { postCreate, isExist, isPostIdExist, getPostData, UserAuthorizeId, deletePost, getAllPosts, getUserDetails, getCommentDetails, getAllPostsCount } = require('./post.service');

const router = Router();
router.post('/', async (req, res, next) => {
    try {
        const userExist = await isExist(req.body.UserId)
        if (!userExist) {
            throw new Error('user that create post not found', { cause: 404 })
        }
        const dataCreated = await postCreate(req.body);
        return res.status(200).json({ message: 'done', success: true, data: { user: dataCreated } })
    } catch (error) {
        return res.status(error.cause || 500).json({ message: error.message, success: false })
    }
})
router.delete('/:id', async (req, res, next) => {
    try {
        const isPostExist = await isPostIdExist(req.params.id);
        if (!isPostExist) {
            throw new Error('post not found', { cause: 404 })
        } else {
            const { UserId } = await getPostData(req.params.id)
            const isUserAuthorize = await UserAuthorizeId(req.body.UserId, UserId);
            if (!isUserAuthorize) {
                throw new Error('you are not authorized to delete this post', { cause: 404 })
            } else {
                await deletePost({ id: req.params.id })
                return res.status(200).json({ message: 'Post deleted', success: true })
            }
        }
    } catch (error) {
        console.log(error.stack)
        return res.status(error.cause || 500).json({ message: error.message, success: false })
    }
})
router.get('/details', async (req, res, next) => {
    try {
        const postDetails = await getAllPosts();
        if (!postDetails.length) {
            return res.status(404).json({ message: 'no posts found', success: false });
        } else {
            const usersId = postDetails.map(post => post.UserId)
            const usersInformations = await Promise.all(usersId.map(userId => getUserDetails(userId)));
            if (!usersInformations.length) {
                return res.status(404).json({ message: 'no user deails', success: false });
            } else {
                const commentsInformations = await Promise.all(usersId.map(userId => getCommentDetails(userId)));
                if (!commentsInformations.length) {
                    return res.status(404).json({ message: 'no comments for this user', success: false });
                } else {
                    const result = postDetails.map((post, index) => {
                        return {
                            "id": post.id,
                            "title": post.title,
                            "user": usersInformations[index],
                            "comment": commentsInformations[index]
                        }
                    })
                    return res.status(200).json({ message: result, success: true })
                }
            }
        }
    } catch (error) {
        return res.status(error.cause || 500).json({ message: error.message, success: false })
    }
})
router.get('/comment-count', async (req, res, next) => {
    try {
        const postDetails = await getAllPosts();
        const usersId = postDetails.map(post=>post.UserId);
        const countAll = await getAllPostsCount(usersId);
        const countEachPost=await Promise.all(usersId.map(userId=>getAllPostsCount(userId)));
        if(!countEachPost){
            return res.status(404).json({message:'no comments found',success:false});
        }else{
            const result=postDetails.map((post,index)=>{
                return{
                    "id":post.id,
                    "title":post.title,
                    "commentCount":countEachPost[index]
                }
            })
            return res.status(200).json({message:result,success:true})
        }
    } catch (error) {
      return res.status(error.cause||500).json({message:error.message,success:false}) 
    }
})
module.exports = { postRouter: router }