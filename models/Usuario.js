const mongoose = require('mongoose')
const {Schema} = mongoose

const usuarioSchema = new Schema(
    {
        nome: {
            type: String,
            required: true,
            minlength: 3,
            maxlength: 250,
        },
        email: {
            type: String,
            required: true,
        },
        idade: {
            type: Date,
            required: true
        },
        senha: {
            type: String,
            minlength: 5,
            maxlength: 20,
            required: true
        }
    }, {timestamps: true}
);

const Usuario = mongoose.model('usuario', usuarioSchema)

module.exports = {Usuario}