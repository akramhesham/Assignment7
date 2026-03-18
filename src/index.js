const express=require('express');
const { connectDB, sequelize } = require('./db');
const { userRouter, postRouter, commentRouter } = require('./modules');
const app=express();
const port =3000;
connectDB();
app.use(express.json());
app.use('/users',userRouter);
app.use('/posts',postRouter);
app.use('/comments',commentRouter);
sequelize.sync();
app.listen(port,()=>{
    console.log('App is running on port',port);
})