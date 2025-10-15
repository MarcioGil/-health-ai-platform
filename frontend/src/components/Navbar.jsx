import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  // Simulação de estado de autenticação
  const isAuthenticated = false;
  const userRole = 'user'; // 'user' ou 'doctor'

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0">
            <Link to="/" className="text-2xl font-bold text-primary hover:text-emerald-600 transition duration-150">
              HealthAI
            </Link>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <Link to="/" className="text-text-dark hover:bg-gray-100 px-3 py-2 rounded-md text-sm font-medium">
                Início
              </Link>
              <Link to="/diagnosis" className="text-text-dark hover:bg-gray-100 px-3 py-2 rounded-md text-sm font-medium">
                Diagnóstico IA
              </Link>
              <Link to="/clinics" className="text-text-dark hover:bg-gray-100 px-3 py-2 rounded-md text-sm font-medium">
                Clínicas Próximas
              </Link>
              {isAuthenticated && userRole === 'user' && (
                <Link to="/history" className="text-text-dark hover:bg-gray-100 px-3 py-2 rounded-md text-sm font-medium">
                  Meu Histórico
                </Link>
              )}
              {isAuthenticated && userRole === 'doctor' && (
                <Link to="/doctor/dashboard" className="text-text-dark hover:bg-gray-100 px-3 py-2 rounded-md text-sm font-medium">
                  Dashboard Médico
                </Link>
              )}
            </div>
          </div>
          <div className="hidden md:block">
            {!isAuthenticated ? (
              <div className="flex items-center space-x-4">
                <Link to="/login" className="text-text-dark hover:text-primary text-sm font-medium">
                  Login
                </Link>
                <Link to="/register" className="btn-primary text-sm">
                  Cadastre-se
                </Link>
              </div>
            ) : (
              <button className="btn-primary bg-red-500 hover:bg-red-600 text-sm">
                Sair
              </button>
            )}
          </div>
          {/* Mobile menu button (omitted for brevity, but a real app would have it) */}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
