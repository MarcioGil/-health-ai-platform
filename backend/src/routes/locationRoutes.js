const express = require('express');
const router = express.Router();

// Simulação de banco de dados de clínicas/especialistas
const clinics = [
    { id: 1, name: 'Clínica Geral Saúde Total', specialty: 'Clínica Geral', address: 'Rua A, 123', latitude: -23.5505, longitude: -46.6333, contact: '(11) 98765-4321' },
    { id: 2, name: 'Cardiologia Dr. Silva', specialty: 'Cardiologia', address: 'Av. B, 456', latitude: -23.5600, longitude: -46.6400, contact: '(11) 91234-5678' },
    { id: 3, name: 'Pediatria Infantil Feliz', specialty: 'Pediatria', address: 'Rua C, 789', latitude: -23.5450, longitude: -46.6250, contact: '(11) 99887-7665' },
    { id: 4, name: 'Hospital Central', specialty: 'Emergência', address: 'Praça D, 101', latitude: -23.5550, longitude: -46.6300, contact: '(11) 95544-3322' },
];

// Rota para buscar clínicas próximas
router.get('/nearby', (req, res) => {
    // Em um projeto real, aqui usaria-se as coordenadas do usuário (req.query.lat, req.query.lon)
    // para calcular a distância e filtrar as clínicas mais próximas.

    // Por enquanto, retorna todas as clínicas simuladas.
    res.status(200).json({
        message: 'Clínicas e especialistas próximos encontrados.',
        clinics
    });
});

// Rota para buscar por especialidade
router.get('/specialty/:name', (req, res) => {
    const specialty = req.params.name;
    const filteredClinics = clinics.filter(c => c.specialty.toLowerCase().includes(specialty.toLowerCase()));

    res.status(200).json({
        message: `Clínicas encontradas para a especialidade: ${specialty}`,
        clinics: filteredClinics
    });
});

module.exports = router;
