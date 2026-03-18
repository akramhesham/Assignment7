const {Sequelize}=require('sequelize')
const sequelize=new Sequelize('assignment7','root','',{
    host:'localhost',
    dialect:'mysql'
})
function connectDB(){
    sequelize.authenticate().then(
        console.log('db is connected successfully')
    ).catch((error)=>{
        console.log('error in connecting to db',error)
    });
}
module.exports={sequelize,connectDB};