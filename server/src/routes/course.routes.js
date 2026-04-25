const router = require('express').Router()

const {getAllCourses, getCourseById} = require('../controllers/course.controller')

router.get('/', getAllCourses)
router.get('/:id', getCourseById)

module.exports = router