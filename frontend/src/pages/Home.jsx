import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="text-center py-16">
      <h1 className="text-5xl font-extrabold text-text-dark mb-4">
        Diagnóstico de Saúde <span className="text-primary">Impulsionado por IA</span>
      </h1>
      <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
        Insira seus sintomas e receba sugestões de possíveis condições médicas com base em um modelo de Machine Learning avançado. Sua saúde em primeiro lugar, com a tecnologia de ponta.
      </p>
      <Link to="/diagnosis" className="btn-primary text-lg inline-block">
        Iniciar Diagnóstico Agora
      </Link>

      <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="card">
          <h2 className="text-2xl font-bold text-primary mb-3">Diagnóstico Inteligente</h2>
          <p className="text-gray-600">Análise de sintomas em tempo real com alta precisão, graças ao nosso modelo de IA.</p>
        </div>
        <div className="card">
          <h2 className="text-2xl font-bold text-primary mb-3">Clínicas Próximas</h2>
          <p className="text-gray-600">Encontre especialistas e clínicas perto de você com integração a mapas e geolocalização.</p>
        </div>
        <div className="card">
          <h2 className="text-2xl font-bold text-primary mb-3">Histórico Completo</h2>
          <p className="text-gray-600">Mantenha um registro seguro de todos os seus diagnósticos e consultas anteriores.</p>
        </div>
      </div>
    </div>
  );
};

export default Home;
