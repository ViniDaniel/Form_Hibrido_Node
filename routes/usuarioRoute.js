const usuariosController = require('../controllers/usuariosController')
const router = require('express').Router()

router.route("/api/usuarios").post(usuariosController.create)


module.exports = router