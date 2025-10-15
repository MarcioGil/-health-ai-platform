import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-text-dark text-white mt-10">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="text-center md:text-left mb-4 md:mb-0">
            <h3 className="text-xl font-bold text-primary">HealthAI</h3>
            <p className="text-sm text-gray-400">Plataforma de Diagnóstico de Saúde com IA</p>
          </div>
          <div className="flex space-x-6 text-sm">
            <a href="#" className="hover:text-primary transition duration-150">Termos de Uso</a>
            <a href="#" className="hover:text-primary transition duration-150">Política de Privacidade</a>
            <a href="#" className="hover:text-primary transition duration-150">Contato</a>
          </div>
        </div>
        <div className="mt-6 pt-4 border-t border-gray-700 text-center text-xs text-gray-500">
          &copy; {new Date().getFullYear()} HealthAI. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
