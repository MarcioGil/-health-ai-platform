import React, { useState, useEffect } from 'react';
import axios from 'axios';

const DoctorDashboard = () => {
  const [stats, setStats] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        // A rota /api/doctor/dashboard é proxy para http://localhost:5000/api/doctor/dashboard
        const response = await axios.get('/api/doctor/dashboard', {
          headers: {
            // Simulação de token de autenticação de médico
            Authorization: 'Bearer fake-jwt-token-99'
          }
        });
        setStats(response.data.stats);
        setIsLoading(false);
      } catch (err) {
        console.error('Erro ao buscar dados do dashboard:', err);
        setError(err.response?.data?.message || 'Ocorreu um erro ao carregar o dashboard. Você está logado como médico?');
        setIsLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (isLoading) {
    return <div className="text-center py-10 text-xl text-primary">Carregando Dashboard Médico...</div>;
  }

  if (error) {
    return <div className="text-center py-10 text-xl text-red-500">{error}</div>;
  }

  return (
    <div className="py-8">
      <h1 className="text-3xl font-bold text-text-dark mb-6 text-center">Dashboard Médico</h1>
      <p className="text-center text-gray-600 mb-8">
        Visão geral e estatísticas dos diagnósticos gerados pela plataforma.
      </p>

      {/* Cards de Estatísticas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="card bg-primary text-white">
          <p className="text-sm font-medium opacity-80">Total de Pacientes</p>
          <p className="text-4xl font-extrabold mt-1">{stats.totalPatients}</p>
        </div>
        <div className="card bg-secondary text-white">
          <p className="text-sm font-medium opacity-80">Total de Diagnósticos</p>
          <p className="text-4xl font-extrabold mt-1">{stats.totalDiagnoses}</p>
        </div>
        <div className="card bg-accent text-text-dark">
          <p className="text-sm font-medium opacity-80">Condição Mais Comum</p>
          <p className="text-xl font-extrabold mt-1">{stats.mostCommonCondition[0]}</p>
          <p className="text-sm">({stats.mostCommonCondition[1]} ocorrências)</p>
        </div>
      </div>

      {/* Lista de Pacientes */}
      <div className="card">
        <h2 className="text-2xl font-bold text-text-dark mb-4">Lista de Pacientes Recentes</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nome</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Último Diagnóstico</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ações</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {stats.patientsList.map((patient) => (
                <tr key={patient.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{patient.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{patient.email}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{patient.last_diagnosis}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <a href={`/doctor/patient/${patient.id}/history`} className="text-secondary hover:text-blue-700">
                      Ver Histórico (Simulação)
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;
