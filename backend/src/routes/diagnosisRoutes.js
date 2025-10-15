const express = require('express');
const router = express.Router();

// Simulação de banco de dados para diagnósticos
const diagnoses = [];

// Middleware de simulação de autenticação
const authenticate = (req, res, next) => {
    // Em um projeto real, aqui seria a verificação do JWT
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ message: 'Acesso negado. Token não fornecido.' });
    }
    // Simulação de usuário logado
    req.user = { id: 1, role: 'user' };
    next();
};

// Rota para submeter sintomas e receber diagnóstico
router.post('/', authenticate, (req, res) => {
    const { symptoms } = req.body;

    if (!symptoms || symptoms.length === 0) {
        return res.status(400).json({ message: 'É necessário fornecer pelo menos um sintoma.' });
    }

    // --- SIMULAÇÃO DO MODELO DE IA/ML ---
    const suggested_condition = symptoms.includes('febre') && symptoms.includes('dor de cabeça')
        ? 'Gripe Comum'
        : symptoms.includes('dor no peito') && symptoms.includes('falta de ar')
        ? 'Possível Angina ou Ataque Cardíaco (Procure ajuda médica imediatamente!)'
        : 'Condição Desconhecida (Sugestão: Procure um Clínico Geral)';

    const confidence_score = Math.random().toFixed(2);

    const explanation = `Baseado nos sintomas relatados (${symptoms.join(', ')}), o modelo de IA sugere a condição de **${suggested_condition}**.
    
    **Aviso Importante:** Esta é apenas uma sugestão baseada em dados. **NUNCA** substitua uma consulta médica real por um diagnóstico de IA. Procure um profissional de saúde para confirmação.`;
    // ------------------------------------

    const newDiagnosis = {
        id: diagnoses.length + 1,
        user_id: req.user.id,
        symptoms_input: symptoms,
        suggested_condition,
        confidence_score: parseFloat(confidence_score),
        explanation,
        timestamp: new Date().toISOString()
    };

    diagnoses.push(newDiagnosis);

    res.status(200).json({
        message: 'Diagnóstico gerado com sucesso.',
        diagnosis: newDiagnosis
    });
});

// Rota para histórico de diagnósticos do usuário
router.get('/history', authenticate, (req, res) => {
    const userHistory = diagnoses.filter(d => d.user_id === req.user.id);
    res.status(200).json({
        message: 'Histórico de diagnósticos recuperado.',
        history: userHistory
    });
});

module.exports = router;
