const { User } = require("../../db")
const userExist = async (condition) => {
    const isExist = await User.findOne({ where: condition })
    if (!isExist) {
        return false;
    }
    return true;
}
const userCreate = async (data) => {
    const userDetails = await User.create(data);
    return userDetails;
}
const userUpdate = async (data, condition) => {
    const [affectedUser] = await User.update(data, { where: condition, validate: false })
    console.log(affectedUser)
    if (affectedUser == 0) {
        throw new Error('user not updated', { cause: 400 })
    }
    return true;
}
const getData = async (condition) => {
    const userDetails = await User.findOne({ where: condition })
    if (!userDetails) {
        throw new Error('user not found', { cause: 404 })
    }
    return userDetails;
}
const getUserByPK = async (condition) => {
    const userDetails = await User.findByPk(condition);
    if (!userDetails) {
        throw new Error('user not found',{cause:404})
    }
    return userDetails;
}
module.exports = { userExist, userCreate, userUpdate, getData, getUserByPK }