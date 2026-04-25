const router = require('express').Router()

const {getHero} = require('../controllers/hero.controller')

router.get('/', getHero)

module.exports = router