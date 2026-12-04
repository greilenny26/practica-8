const mongoose = require('mongoose')

// Define los campos del usuario y hace que el email sea único.
const usuarioSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    // El hash se consulta de forma explícita al iniciar sesión.
    password: { type: String, required: true, select: false }
})

module.exports = mongoose.model('Usuario', usuarioSchema)
