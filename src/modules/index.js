const { commentRouter } = require('./comment/comment.controller.js')
const { postRouter } = require('./post/post.controller.js')
const {userRouter}=require('./user/user.controller.js')

module.exports={userRouter,postRouter,commentRouter}