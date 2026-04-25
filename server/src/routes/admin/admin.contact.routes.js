const router = require('express').Router()
const isAuth = require('../../middlewares/isAuth')
const isAdmin = require('../../middlewares/isAdmin')
const { upsertContact } = require('../../controllers/admin/admin.contact.controller')

router.post('/', isAuth, isAdmin, upsertContact)

module.exports = router