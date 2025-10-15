import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setSuccess(null);

    try {
      // A rota /api/auth/login é proxy para http://localhost:5000/api/auth/login
      const response = await axios.post('/api/auth/login', { email, password });
      setSuccess('Login realizado com sucesso! Redirecionando...');
      // Em um app real, você salvaria o token e redirecionaria o usuário
      console.log('Token de Autenticação:', response.data.token);
      // Simulação de redirecionamento
      setTimeout(() => {
        window.location.href = response.data.user.role === 'doctor' ? '/doctor/dashboard' : '/';
      }, 1500);
    } catch (err) {
      console.error('Erro no login:', err);
      setError(err.response?.data?.message || 'Erro ao tentar fazer login. Verifique suas credenciais.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto py-8">
      <h1 className="text-3xl font-bold text-text-dark mb-6 text-center">Acesse sua Conta</h1>
      <div className="card">
        <form onSubmit={handleLogin}>
          {error && (
            <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-lg text-sm">
              {error}
            </div>
          )}
          {success && (
            <div className="mb-4 p-3 bg-green-100 border border-green-400 text-green-700 rounded-lg text-sm">
              {success}
            </div>
          )}

          <div className="mb-4">
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              id="email"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="mb-6">
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
              Senha
            </label>
            <input
              type="password"
              id="password"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-primary focus:border-primary"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="btn-primary w-full"
            disabled={isLoading}
          >
            {isLoading ? 'Entrando...' : 'Entrar'}
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600">
            Não tem uma conta?{' '}
            <Link to="/register" className="text-secondary hover:text-blue-700 font-medium">
              Cadastre-se aqui
            </Link>
          </p>
          <div className="mt-4 border-t pt-4">
            <p className="text-sm text-gray-500 mb-2">Ou entre com:</p>
            <button className="w-full p-3 border border-gray-300 rounded-lg flex items-center justify-center hover:bg-gray-50 transition duration-150">
              <img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" alt="Google" className="w-5 h-5 mr-2" />
              Entrar com Google (Simulação OAuth)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
