'use client';

import { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { properties } from '@/lib/data';
import PropertyCard from './PropertyCard';
import { Filter, SlidersHorizontal, X, Search } from 'lucide-react';

export default function PropertyFilter() {
  const [filterType, setFilterType] = useState('Todos');
  const [filterCity, setFilterCity] = useState('Todas');
  const [filterPrice, setFilterPrice] = useState('Qualquer');
  const [filterBeds, setFilterBeds] = useState('Qualquer');

  const filteredProperties = useMemo(() => {
    return properties.filter((prop) => {
      if (filterType !== 'Todos' && prop.type !== filterType) return false;
      if (filterCity !== 'Todas' && prop.city !== filterCity) return false;
      
      if (filterPrice !== 'Qualquer') {
        if (filterPrice === '0-500k' && prop.price > 500000) return false;
        if (filterPrice === '500k-1m' && (prop.price <= 500000 || prop.price > 1000000)) return false;
        if (filterPrice === '1m+' && prop.price <= 1000000) return false;
      }

      if (filterBeds !== 'Qualquer') {
        if (filterBeds === '4+' && prop.bedrooms < 4) return false;
        if (filterBeds !== '4+' && prop.bedrooms !== parseInt(filterBeds)) return false;
      }

      return true;
    });
  }, [filterType, filterCity, filterPrice, filterBeds]);

  const uniqueCities = Array.from(new Set(properties.map(p => p.city)));

  return (
    <section id="imoveis" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="text-center md:text-left w-full">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">
              Oportunidades Selecionadas
            </h2>
            <p className="text-gray-600 max-w-2xl text-lg mx-auto md:mx-0">
              Imóveis escolhidos a dedo para o seu estilo de vida.
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-12 flex flex-wrap items-center gap-4 md:gap-6">
          <div className="flex items-center gap-2 text-gray-700 font-semibold mr-4">
            <Filter className="w-5 h-5 text-primary" />
            Filtros:
          </div>
          
          <select 
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="bg-gray-50 border border-gray-200 text-gray-700 text-sm rounded-xl focus:ring-primary focus:border-primary block p-3 font-medium cursor-pointer hover:bg-gray-100 transition-colors"
          >
            <option value="Todos">Todos os Tipos</option>
            <option value="Casa">Casa</option>
            <option value="Apartamento">Apartamento</option>
            <option value="Cobertura">Cobertura</option>
          </select>

          <select 
            value={filterCity}
            onChange={(e) => setFilterCity(e.target.value)}
            className="bg-gray-50 border border-gray-200 text-gray-700 text-sm rounded-xl focus:ring-primary focus:border-primary block p-3 font-medium cursor-pointer hover:bg-gray-100 transition-colors"
          >
            <option value="Todas">Todas as Cidades</option>
            {uniqueCities.map(city => (
              <option key={city} value={city}>{city}</option>
            ))}
          </select>

          <select 
            value={filterPrice}
            onChange={(e) => setFilterPrice(e.target.value)}
            className="bg-gray-50 border border-gray-200 text-gray-700 text-sm rounded-xl focus:ring-primary focus:border-primary block p-3 font-medium cursor-pointer hover:bg-gray-100 transition-colors"
          >
            <option value="Qualquer">Qualquer Preço</option>
            <option value="0-500k">Até R$ 500.000</option>
            <option value="500k-1m">R$ 500k a R$ 1M</option>
            <option value="1m+">Acima de R$ 1M</option>
          </select>

          <select 
            value={filterBeds}
            onChange={(e) => setFilterBeds(e.target.value)}
            className="bg-gray-50 border border-gray-200 text-gray-700 text-sm rounded-xl focus:ring-primary focus:border-primary block p-3 font-medium cursor-pointer hover:bg-gray-100 transition-colors"
          >
            <option value="Qualquer">Quartos</option>
            <option value="1">1 Quarto</option>
            <option value="2">2 Quartos</option>
            <option value="3">3 Quartos</option>
            <option value="4+">4+ Quartos</option>
          </select>

          {(filterType !== 'Todos' || filterCity !== 'Todas' || filterPrice !== 'Qualquer' || filterBeds !== 'Qualquer') && (
            <button 
              onClick={() => {
                setFilterType('Todos');
                setFilterCity('Todas');
                setFilterPrice('Qualquer');
                setFilterBeds('Qualquer');
              }}
              className="ml-auto flex items-center gap-2 text-sm text-gray-500 hover:text-primary font-medium transition-colors"
            >
              <X className="w-4 h-4" />
              Limpar Filtros
            </button>
          )}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProperties.length > 0 ? (
            filteredProperties.map((property, index) => (
              <motion.div
                key={property.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <PropertyCard property={property} />
              </motion.div>
            ))
          ) : (
            <div className="col-span-full py-20 text-center flex flex-col items-center justify-center">
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mb-6">
                <Search className="w-10 h-10 text-gray-400" />
              </div>
              <h3 className="text-2xl font-display font-bold text-gray-900 mb-2">Nenhum imóvel encontrado</h3>
              <p className="text-gray-500 max-w-md">
                Não encontramos nenhum imóvel com os filtros selecionados. Tente ajustar sua busca ou entre em contato para um atendimento personalizado.
              </p>
              <button 
                onClick={() => {
                  setFilterType('Todos');
                  setFilterCity('Todas');
                  setFilterPrice('Qualquer');
                  setFilterBeds('Qualquer');
                }}
                className="mt-8 bg-primary text-white px-6 py-3 rounded-xl font-semibold hover:bg-primary-dark transition-colors"
              >
                Limpar Filtros
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
