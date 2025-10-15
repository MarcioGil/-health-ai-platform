import React, { useState, useEffect } from 'react';
import axios from 'axios';

const History = () => {
  const [history, setHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        // A rota /api/diagnosis/history é proxy para http://localhost:5000/api/diagnosis/history
        const response = await axios.get('/api/diagnosis/history', {
          headers: {
            // Simulação de token de autenticação
            Authorization: 'Bearer fake-jwt-token-1'
          }
        });
        setHistory(response.data.history.reverse()); // Mostrar os mais recentes primeiro
        setIsLoading(false);
      } catch (err) {
        console.error('Erro ao buscar histórico:', err);
        setError(err.response?.data?.message || 'Ocorreu um erro ao carregar o histórico. Você está logado?');
        setIsLoading(false);
      }
    };

    fetchHistory();
  }, []);

  if (isLoading) {
    return <div className="text-center py-10 text-xl text-primary">Carregando histórico de diagnósticos...</div>;
  }

  if (error) {
    return <div className="text-center py-10 text-xl text-red-500">{error}</div>;
  }

  return (
    <div className="max-w-4xl mx-auto py-8">
      <h1 className="text-3xl font-bold text-text-dark mb-8 text-center">Meu Histórico de Diagnósticos</h1>

      {history.length === 0 ? (
        <div className="card text-center">
          <p className="text-xl text-gray-600">Você ainda não possui diagnósticos registrados.</p>
          <p className="mt-4">
            <a href="/diagnosis" className="text-secondary hover:text-blue-700 font-medium">
              Clique aqui para iniciar seu primeiro diagnóstico.
            </a>
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {history.map((item) => (
            <div key={item.id} className="card border-l-4 border-secondary">
              <div className="flex justify-between items-start mb-2">
                <h2 className="text-xl font-bold text-text-dark">{item.suggested_condition}</h2>
                <span className="text-sm text-gray-500">
                  {new Date(item.timestamp).toLocaleDateString()}
                </span>
              </div>
              <p className="text-sm font-medium text-primary mb-2">
                Sintomas: {item.symptoms_input.join(', ')}
              </p>
              <p className="text-gray-700 text-sm">
                Confiança do Modelo: <span className="font-bold">{Math.round(item.confidence_score * 100)}%</span>
              </p>
              <details className="mt-3">
                <summary className="cursor-pointer text-secondary hover:text-blue-700 font-medium text-sm">
                  Ver Explicação Completa
                </summary>
                <div className="mt-2 p-3 bg-gray-50 rounded-lg text-sm text-gray-600">
                  <p dangerouslySetInnerHTML={{ __html: item.explanation.replace(/\n/g, '<br/>') }}></p>
                </div>
              </details>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default History;
