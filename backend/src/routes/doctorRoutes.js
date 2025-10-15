const express = require('express');
const router = express.Router();

// Simulação de banco de dados para pacientes e diagnósticos (apenas para demonstração)
const patients = [
    { id: 1, name: 'João da Silva', email: 'joao@example.com', last_diagnosis: 'Gripe Comum' },
    { id: 2, name: 'Maria Souza', email: 'maria@example.com', last_diagnosis: 'Possível Angina' },
    { id: 3, name: 'Pedro Santos', email: 'pedro@example.com', last_diagnosis: 'Condição Desconhecida' },
];

const diagnosesData = [
    { id: 1, patient_id: 1, condition: 'Gripe Comum', date: '2024-10-01', confidence: 0.92 },
    { id: 2, patient_id: 2, condition: 'Possível Angina', date: '2024-10-05', confidence: 0.85 },
    { id: 3, patient_id: 1, condition: 'Resfriado', date: '2024-10-10', confidence: 0.78 },
    { id: 4, patient_id: 3, condition: 'Condição Desconhecida', date: '2024-10-15', confidence: 0.55 },
];

// Middleware de simulação de autenticação para médicos
const authenticateDoctor = (req, res, next) => {
    // Em um projeto real, aqui seria a verificação do JWT e da role 'doctor'
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ message: 'Acesso negado. Token não fornecido.' });
    }
    // Simulação de usuário logado como médico
    req.user = { id: 99, role: 'doctor' };

    // Simulação de verificação de role
    if (req.user.role !== 'doctor') {
        return res.status(403).json({ message: 'Acesso proibido. Apenas médicos podem acessar esta área.' });
    }

    next();
};

// Rota para Dashboard - Visão Geral
router.get('/dashboard', authenticateDoctor, (req, res) => {
    const totalPatients = patients.length;
    const totalDiagnoses = diagnosesData.length;
    const mostCommonCondition = diagnosesData.reduce((acc, curr) => {
        acc[curr.condition] = (acc[curr.condition] || 0) + 1;
        return acc;
    }, {});

    const stats = {
        totalPatients,
        totalDiagnoses,
        patientsList: patients,
        diagnosesOverview: diagnosesData,
        mostCommonCondition: Object.entries(mostCommonCondition).sort(([, a], [, b]) => b - a)[0]
    };

    res.status(200).json({
        message: 'Dados do Dashboard de Médico recuperados.',
        stats
    });
});

// Rota para Histórico de um Paciente Específico
router.get('/patient/:id/history', authenticateDoctor, (req, res) => {
    const patientId = parseInt(req.params.id);
    const patient = patients.find(p => p.id === patientId);

    if (!patient) {
        return res.status(404).json({ message: 'Paciente não encontrado.' });
    }

    const history = diagnosesData.filter(d => d.patient_id === patientId);

    res.status(200).json({
        message: `Histórico de diagnósticos para o paciente ${patient.name}.`,
        patient,
        history
    });
});

module.exports = router;
