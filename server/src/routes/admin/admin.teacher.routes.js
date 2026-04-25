const router = require('express').Router()

const isAuth = require('../../middlewares/isAuth')
const isAdmin = require('../../middlewares/isAdmin')


const { createTeacher, updateTeacher, deleteTeacher} = require('../../controllers/admin/admin.teacher.controller')

router.post('/', isAuth, isAdmin, createTeacher)
router.put('/:id', isAuth, isAdmin, updateTeacher)
router.delete('/:id', isAuth, isAdmin, deleteTeacher)

module.exports = router