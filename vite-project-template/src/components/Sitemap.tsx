import React from 'react';
import { Link } from 'react-router-dom';

export default function Sitemap() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6 font-sans">
      <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-8 border border-gray-100">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Sitemap (Preview Mode)</h1>
        <p className="text-gray-500 mb-6 text-sm">
          Ambiente de desenvolvimento detectado. Navegue pelas rotas disponíveis abaixo:
        </p>
        
        <nav className="flex flex-col gap-3">
          <Link 
            to="/lp-video" 
            className="p-4 rounded-lg border border-gray-200 hover:border-blue-500 hover:bg-blue-50 transition-all flex justify-between items-center group"
          >
            <span className="font-medium text-gray-700 group-hover:text-blue-700">Landing Page (Video)</span>
            <span className="text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity">→</span>
          </Link>
          {/* Adicione mais rotas aqui conforme o projeto cresce */}
        </nav>
      </div>
    </div>
  );
}
