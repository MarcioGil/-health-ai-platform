const express = require('express');
const router = express.Router();

// Simulação de banco de dados em memória
const users = [];

// Rota de Cadastro
router.post('/register', (req, res) => {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password || !role) {
        return res.status(400).json({ message: 'Todos os campos são obrigatórios.' });
    }

    // Simulação de hash de senha
    const password_hash = `hashed_${password}`;

    const newUser = {
        id: users.length + 1,
        name,
        email,
        password_hash,
        role: role === 'doctor' ? 'doctor' : 'user',
        created_at: new Date().toISOString()
    };

    users.push(newUser);

    // Simulação de token JWT
    const token = `fake-jwt-token-${newUser.id}`;

    res.status(201).json({
        message: 'Usuário registrado com sucesso!',
        user: { id: newUser.id, name, email, role: newUser.role },
        token
    });
});

// Rota de Login
router.post('/login', (req, res) => {
    const { email, password } = req.body;

    const user = users.find(u => u.email === email);

    if (!user || user.password_hash !== `hashed_${password}`) {
        return res.status(401).json({ message: 'Credenciais inválidas.' });
    }

    // Simulação de token JWT
    const token = `fake-jwt-token-${user.id}`;

    res.status(200).json({
        message: 'Login realizado com sucesso!',
        user: { id: user.id, name: user.name, email: user.email, role: user.role },
        token
    });
});

module.exports = router;
