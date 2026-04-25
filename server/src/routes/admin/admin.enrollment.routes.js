const router = require('express').Router()

const isAuth = require('../../middlewares/isAuth')
const isAdmin = require('../../middlewares/isAdmin')

const {getAllEnrollments, updateEnrollment, deleteEnrollment} = require('../../controllers/admin/admin.enrollment.controller')


router.get('/', isAuth, isAdmin, getAllEnrollments)
router.put('/:id', isAuth, isAdmin, updateEnrollment)
router.delete('/:id', isAuth, isAdmin, deleteEnrollment)


module.exports = router