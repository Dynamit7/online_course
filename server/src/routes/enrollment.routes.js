const router = require("express").Router()

const { createEnrollment } = require('../controllers/enrollment.controller')

router.post('/', createEnrollment)

module.exports = router