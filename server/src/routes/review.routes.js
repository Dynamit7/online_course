const router = require('express').Router()

const {getAllReviews} = require('../controllers/review.controller')

router.get('/', getAllReviews)

module.exports = router