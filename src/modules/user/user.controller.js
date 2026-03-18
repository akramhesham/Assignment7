const { Router } = require('express');
const { userExist, userCreate, userUpdate, getData, getUserByPK } = require('./user.service');

const router = Router();
router.post('/signup', async (req, res, next) => {
    try {
        const isExist = await userExist( req.body);
        if (isExist) {
            throw new Error('user is already exist', { cause: 409 })
        }
        const userDetails = await userCreate(req.body);
        return res.status(200).json({ message: 'user added successfully', success: true, data: { user: userDetails } })
    } catch (error) {
        return res.status(error.cause || 500).json({ message: error.message, success: false })
    }
})

router.put('/:id', async (req, res, next) => {
    try {
        await userUpdate(req.body, { id: req.params.id });
        return res.status(200).json({ message: 'User created or updated successfully', success: true })
    } catch (error) {
        return res.status(error.cause || 500).json({ message: error.message, success: false })
    }
})
router.get('/by-email', async (req, res, next) => {
    try {
        const userDetails = await getData(req.query)
        return res.status(200).json({ message: 'done', success: true, data: { user: userDetails } })
    } catch (error) {
        return res.status(error.cause || 500).json({ message: error.message, success: false })
    }
})
router.get('/:id', async (req, res, next) => {
    try {
        const userDetails = await getUserByPK(req.params.id)
        return res.status(200).json({ message: 'done', success: true, data: { user: userDetails } })
    } catch (error) {
        console.log(error.stack)
        return res.status(error.cause || 500).json({ message: error.message, success: false })
    }
})
module.exports = { userRouter: router }