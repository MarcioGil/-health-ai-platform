import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Clinics = () => {
  const [clinics, setClinics] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchClinics = async () => {
      try {
        // A rota /api/location/nearby é proxy para http://localhost:5000/api/location/nearby
        const response = await axios.get('/api/location/nearby');
        setClinics(response.data.clinics);
        setIsLoading(false);
      } catch (err) {
        console.error('Erro ao buscar clínicas:', err);
        setError('Não foi possível carregar a lista de clínicas. Verifique a conexão com o backend.');
        setIsLoading(false);
      }
    };

    fetchClinics();
  }, []);

  if (isLoading) {
    return <div className="text-center py-10 text-xl text-primary">Carregando clínicas próximas...</div>;
  }

  if (error) {
    return <div className="text-center py-10 text-xl text-red-500">{error}</div>;
  }

  return (
    <div className="max-w-6xl mx-auto py-8">
      <h1 className="text-3xl font-bold text-text-dark mb-6 text-center">Clínicas e Especialistas Próximos</h1>
      <p className="text-center text-gray-600 mb-8">
        Abaixo está uma lista simulada de clínicas e especialistas. Em uma aplicação real, esta lista seria filtrada por sua localização atual e exibida em um mapa interativo.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {clinics.map((clinic) => (
          <div key={clinic.id} className="card border-l-4 border-primary">
            <h2 className="text-xl font-bold text-text-dark mb-2">{clinic.name}</h2>
            <p className="text-sm font-semibold text-secondary mb-3">{clinic.specialty}</p>
            <p className="text-gray-600 text-sm mb-1">
              <span className="font-medium">Endereço:</span> {clinic.address}
            </p>
            <p className="text-gray-600 text-sm mb-3">
              <span className="font-medium">Contato:</span> {clinic.contact}
            </p>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${clinic.latitude},${clinic.longitude}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:text-emerald-600 text-sm font-medium transition duration-150"
            >
              Ver no Mapa (Simulação) &rarr;
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Clinics;
