const router = require('express').Router()

router.get("/formulario", (req,res) => {
    res.render("formulario")
})

router.get("/home", (req,res) => {
    res.render("home")
})

module.exports = router