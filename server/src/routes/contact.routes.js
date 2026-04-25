const router = require('express').Router()
const { getContacts } = require('../controllers/contact.controller')

router.get('/', getContacts)

module.exports = router