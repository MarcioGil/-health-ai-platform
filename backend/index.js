const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares
app.use(cors());
app.use(express.json()); // Para parsear application/json

// Rota de Teste
app.get('/', (req, res) => {
    res.status(200).json({
        message: 'API da Plataforma de Diagnóstico de Saúde com IA está online!',
        version: '1.0.0'
    });
});

// Rotas de Usuário (Simulação de Autenticação)
const authRoutes = require('./src/routes/authRoutes');
app.use('/api/auth', authRoutes);

// Rotas de Diagnóstico (Simulação de IA/ML)
const diagnosisRoutes = require('./src/routes/diagnosisRoutes');
app.use('/api/diagnosis', diagnosisRoutes);

// Rotas de Geolocalização (Simulação de Clínicas)
const locationRoutes = require('./src/routes/locationRoutes');
app.use('/api/location', locationRoutes);

// Rotas de Médico/Admin (Simulação de Dashboard)
const doctorRoutes = require('./src/routes/doctorRoutes');
app.use('/api/doctor', doctorRoutes);

// Inicialização do Servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
    console.log(`Acesse: http://localhost:${PORT}`);
});
