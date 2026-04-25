const router = require('express').Router()
const isAuth = require('../../middlewares/isAuth')
const isAdmin = require('../../middlewares/isAdmin')


const {getUsers, createUser, updateUser, deleteUser} = require('../../controllers/admin/admin.user.controller')


router.get('/', isAuth, isAdmin, getUsers)
router.post('/', isAuth, isAdmin, createUser)
router.put('/:id', isAuth, isAdmin, updateUser)
router.delete('/:id', isAuth, isAdmin, deleteUser)

module.exports = router