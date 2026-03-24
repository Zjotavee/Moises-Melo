import React, { useMemo } from 'react';
import {
  BrowserRouter,
  HashRouter,
  Routes,
  Route,
  Navigate,
} from 'react-router-dom';
import Sitemap from './components/Sitemap';
import LpVideo from './components/LpVideo';

/**
 * Função utilitária para detecção de ambiente.
 * Retorna true se o hostname ou href conter qualquer uma das strings indicadoras de proxy.
 */
const checkPreviewEnvironment = (): boolean => {
  if (typeof window === 'undefined') return false;
  
  const href = window.location.href.toLowerCase();
  const hostname = window.location.hostname.toLowerCase();
  
  const proxyIndicators = [
    'googleusercontent',
    'webcontainer',
    'shim',
    '.goog',
    'scf.usercontent',
    'stackblitz',
    'codesandbox'
  ];

  return proxyIndicators.some(
    indicator => href.includes(indicator) || hostname.includes(indicator)
  );
};

export default function App() {
  // Memoiza a verificação para evitar re-renderizações desnecessárias
  const isPreview = useMemo(() => checkPreviewEnvironment(), []);

  // Seleção dinâmica do Router (Roteamento Híbrido Agressivo)
  // Preview: HashRouter (evita quebra de rotas em proxies complexos)
  // Produção: BrowserRouter (SEO, UTMs, Pixels)
  const Router = isPreview ? HashRouter : BrowserRouter;

  return (
    <Router>
      <Routes>
        {/* Redirecionamento Inteligente na Raiz */}
        <Route 
          path="/" 
          element={<Navigate to={isPreview ? "/sitemap" : "/lp-video"} replace />} 
        />
        
        {/* Rotas da Aplicação */}
        <Route path="/sitemap" element={<Sitemap />} />
        <Route path="/lp-video" element={<LpVideo />} />
        
        {/* Fallback para 404 */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}
