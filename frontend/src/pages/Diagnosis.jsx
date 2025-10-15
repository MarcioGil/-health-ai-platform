import React, { useState } from 'react';
import axios from 'axios';

const Diagnosis = () => {
  const [symptoms, setSymptoms] = useState('');
  const [diagnosisResult, setDiagnosisResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleDiagnosis = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setDiagnosisResult(null);

    // Converte a string de sintomas em um array, removendo espaços e convertendo para minúsculas
    const symptomsArray = symptoms.split(',').map(s => s.trim().toLowerCase()).filter(s => s.length > 0);

    if (symptomsArray.length === 0) {
      setError('Por favor, insira pelo menos um sintoma.');
      setIsLoading(false);
      return;
    }

    try {
      // A rota /api/diagnosis é proxy para http://localhost:5000/api/diagnosis
      const response = await axios.post('/api/diagnosis', { symptoms: symptomsArray }, {
        headers: {
          // Simulação de token de autenticação
          Authorization: 'Bearer fake-jwt-token-1'
        }
      });
      setDiagnosisResult(response.data.diagnosis);
    } catch (err) {
      console.error('Erro ao obter diagnóstico:', err);
      setError(err.response?.data?.message || 'Ocorreu um erro ao processar o diagnóstico. Tente novamente.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-8">
      <h1 className="text-3xl font-bold text-text-dark mb-6 text-center">Formulário Inteligente de Sintomas</h1>
      <div className="card">
        <form onSubmit={handleDiagnosis}>
          <div className="mb-6">
            <label htmlFor="symptoms" className="block text-lg font-medium text-gray-700 mb-2">
              Quais sintomas você está sentindo?
            </label>
            <textarea
              id="symptoms"
              rows="4"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary transition duration-150"
              placeholder="Ex: febre, dor de cabeça, tosse seca, dor no peito"
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
              required
            ></textarea>
            <p className="text-sm text-gray-500 mt-1">Separe os sintomas por vírgula.</p>
          </div>
          <button
            type="submit"
            className="btn-primary w-full flex justify-center items-center"
            disabled={isLoading}
          >
            {isLoading ? (
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : (
              'Obter Sugestão de Diagnóstico'
            )}
          </button>
        </form>

        {error && (
          <div className="mt-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
            <p className="font-bold">Erro:</p>
            <p>{error}</p>
          </div>
        )}

        {diagnosisResult && (
          <div className="mt-8 pt-6 border-t border-gray-200">
            <h2 className="text-2xl font-bold text-primary mb-4">Resultado do Diagnóstico IA</h2>
            <div className="bg-green-50 p-4 rounded-lg border border-green-200">
              <p className="text-lg font-semibold text-gray-800 mb-2">Condição Sugerida:</p>
              <p className="text-2xl font-extrabold text-secondary">{diagnosisResult.suggested_condition}</p>
              <p className="text-sm text-gray-600 mt-2">
                Pontuação de Confiança do Modelo: <span className="font-bold text-accent">{diagnosisResult.confidence_score * 100}%</span>
              </p>
            </div>
            <div className="mt-4 p-4 bg-white rounded-lg border border-gray-200 shadow-sm">
              <p className="text-lg font-semibold text-gray-800 mb-2">Explicação:</p>
              <p className="text-gray-700" dangerouslySetInnerHTML={{ __html: diagnosisResult.explanation.replace(/\n/g, '<br/>') }}></p>
            </div>
            <p className="mt-4 text-sm text-red-600 font-medium">
              Lembre-se: Este resultado é uma sugestão de IA e não substitui a avaliação de um profissional de saúde.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Diagnosis;
