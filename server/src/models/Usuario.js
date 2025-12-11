const mongoose = require('mongoose');
const bcrypt = require('bcryptjs'); // Para criptografar senhas (boas práticas de segurança)

const UsuarioSchema = new mongoose.Schema({
    nome: {
        type: String,
        required: [true, 'O nome é obrigatório.'],
        trim: true
    },
    email: {
        type: String,
        required: [true, 'O e-mail é obrigatório.'],
        unique: true,
        match: [/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/, 'Por favor, use um e-mail válido.']
    },
    senha: {
        type: String,
        required: [true, 'A senha é obrigatória.'],
        minlength: [6, 'A senha deve ter pelo menos 6 caracteres.'],
        select: false // Não retorna a senha em consultas padrão
    },
    role: {
        type: String,
        enum: ['cliente', 'admin'],
        default: 'cliente'
    }
}, { timestamps: true });

// Middleware Mongoose: Criptografar senha antes de salvar
UsuarioSchema.pre('save', async function(next) {
    if (!this.isModified('senha')) {
        next();
    }
    const salt = await bcrypt.genSalt(10);
    this.senha = await bcrypt.hash(this.senha, salt);
});

module.exports = mongoose.model('Usuario', UsuarioSchema);