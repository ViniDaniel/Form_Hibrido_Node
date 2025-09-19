const {Usuario: UsuarioModel} = require('../models/Usuario')

const usuariosController = {
    create: async (req, res) => {
        try {
            const {nome, email, idade, senha} = req.body

            const usuario = {nome, email, idade, senha}

            const response = await UsuarioModel.create(usuario)
            console.log(response)
            return res.render("home", {usuario})

            

        } catch (error) {
            console.error(error)
            return res.status(500).json({message: "Erro interno"})
        }
    }
}

module.exports = usuariosController