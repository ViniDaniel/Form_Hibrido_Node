const router = require('express').Router()

const usuarioRoute = require('./usuarioRoute')
router.use("/", usuarioRoute)

const pages = require('./pages')
router.use("/", pages)
module.exports = router