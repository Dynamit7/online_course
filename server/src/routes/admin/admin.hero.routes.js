const router = require('express').Router()

const isAuth = require('../../middlewares/isAuth')
const isAdmin = require('../../middlewares/isAdmin')

const {createHero} = require('../../controllers/admin/admin.hero.controller')

router.post('/', isAuth, isAdmin, createHero)


module.exports = router