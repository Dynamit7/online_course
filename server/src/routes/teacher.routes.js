const router = require('express').Router()

const {getAllTeachers} = require('../controllers/teacher.controller')

router.get('/', getAllTeachers)

module.exports = router