import React from 'react';

export default function LpVideo() {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-6">
      <h1 className="text-4xl md:text-6xl font-bold mb-4 text-center tracking-tight">
        A Oferta Principal
      </h1>
      <p className="text-gray-400 mb-8 text-center max-w-lg">
        Esta é a rota de produção (/lp-video). O tráfego real será direcionado para cá.
      </p>
      <div className="w-full max-w-3xl aspect-video bg-gray-900 rounded-2xl border border-gray-800 flex items-center justify-center shadow-2xl">
        <span className="text-gray-600 font-medium">[ Video Player Placeholder ]</span>
      </div>
    </div>
  );
}
