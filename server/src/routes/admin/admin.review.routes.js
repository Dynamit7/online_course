const router = require('express').Router()
const isAuth = require('../../middlewares/isAuth')
const isAdmin = require('../../middlewares/isAdmin')
const { createReview, updateReview, deleteReview } = require('../../controllers/admin/admin.review.controller')

router.post('/', isAuth, isAdmin, createReview)
router.put('/:id', isAuth, isAdmin, updateReview)
router.delete('/:id', isAuth, isAdmin, deleteReview)

module.exports = router