import { Property } from '@/lib/data';
import { Bed, Bath, Car, Maximize, MapPin } from 'lucide-react';
import Link from 'next/link';

interface PropertyCardProps {
  property: Property;
}

export default function PropertyCard({ property }: PropertyCardProps) {
  return (
    <div className="group bg-white rounded-[14px] overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl hover:border-primary/30 transition-all duration-300 flex flex-col h-full">
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={property.images[0]}
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        {/* Badges */}
        <div className="absolute top-4 left-4 flex gap-2">
          <span className="bg-primary text-white text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider shadow-md">
            {property.transaction}
          </span>
          <span className="bg-gray-900/80 backdrop-blur-sm text-white text-xs font-semibold px-3 py-1.5 rounded-full uppercase tracking-wider shadow-md">
            {property.type}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center gap-1.5 text-gray-500 text-sm font-medium mb-3">
          <MapPin className="w-4 h-4 text-primary" />
          <span className="truncate">{property.location}</span>
        </div>

        <h3 className="text-xl font-display font-bold text-gray-900 mb-4 line-clamp-2 group-hover:text-primary transition-colors">
          {property.title}
        </h3>

        {/* Features Grid */}
        <div className="grid grid-cols-4 gap-4 mb-6 pt-4 border-t border-gray-100">
          <div className="flex flex-col items-center justify-center gap-1 text-gray-600">
            <Maximize className="w-5 h-5 text-gray-400" />
            <span className="text-xs font-semibold">{property.area}m²</span>
          </div>
          <div className="flex flex-col items-center justify-center gap-1 text-gray-600">
            <Bed className="w-5 h-5 text-gray-400" />
            <span className="text-xs font-semibold">{property.bedrooms}</span>
          </div>
          <div className="flex flex-col items-center justify-center gap-1 text-gray-600">
            <Bath className="w-5 h-5 text-gray-400" />
            <span className="text-xs font-semibold">{property.bathrooms}</span>
          </div>
          <div className="flex flex-col items-center justify-center gap-1 text-gray-600">
            <Car className="w-5 h-5 text-gray-400" />
            <span className="text-xs font-semibold">{property.garage}</span>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-auto flex flex-col gap-4 pt-4 border-t border-gray-100">
          <div>
            <p className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-0.5">
              {property.transaction === 'Venda' ? 'Valor de Venda' : 'Valor do Aluguel'}
            </p>
            <p className="text-2xl font-display font-bold text-gray-900">
              {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(property.price)}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href={`/imoveis/${property.id}`}
              className="flex-1 text-center bg-gray-50 hover:bg-gray-100 text-gray-900 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors border border-gray-200"
            >
              Ver detalhes
            </Link>
            <a
              href={`https://wa.me/5583996108531?text=Olá!%20Tenho%20interesse%20no%20imóvel:%20${property.title}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 text-center bg-black hover:bg-gray-800 text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors border border-black"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
