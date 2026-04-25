const router = require('express').Router()

const isAuth = require('../../middlewares/isAuth')
const isAdmin = require('../../middlewares/isAdmin')

const {createCourse, updateCourse, deleteCourse} = require('../../controllers/admin/admin.course.controller')

router.post('/', isAuth, isAdmin, createCourse)
router.put('/:id', isAuth, isAdmin, updateCourse)
router.delete('/:id', isAuth, isAdmin, deleteCourse)

module.exports = router