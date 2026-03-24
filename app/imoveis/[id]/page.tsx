import { properties } from '@/lib/data';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { Bed, Bath, Car, Maximize, MapPin, Check, ChevronLeft } from 'lucide-react';
import Link from 'next/link';

export default async function PropertyDetails({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const property = properties.find(p => p.id === resolvedParams.id);

  if (!property) {
    notFound();
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(price);
  };

  return (
    <main className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      
      <div className="pt-24 pb-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <Link href="/#imoveis" className="inline-flex items-center gap-2 text-gray-500 hover:text-primary font-medium mb-6 transition-colors">
          <ChevronLeft className="w-4 h-4" />
          Voltar para imóveis
        </Link>

        {/* Header Info */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="bg-primary text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                {property.transaction}
              </span>
              <span className="bg-gray-200 text-gray-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                {property.type}
              </span>
            </div>
            <h1 className="text-3xl md:text-5xl font-display font-bold text-gray-900 mb-4 leading-tight">
              {property.title}
            </h1>
            <div className="flex items-center gap-2 text-gray-600 font-medium">
              <MapPin className="w-5 h-5 text-primary" />
              {property.location}
            </div>
          </div>
          <div className="text-left md:text-right">
            <p className="text-sm text-gray-500 font-medium uppercase tracking-wider mb-1">
              {property.transaction === 'Venda' ? 'Valor de Venda' : 'Valor do Aluguel'}
            </p>
            <p className="text-4xl font-display font-bold text-primary">
              {formatPrice(property.price)}
            </p>
          </div>
        </div>

        {/* Image Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12 h-[400px] md:h-[500px] rounded-3xl overflow-hidden">
          <div className="md:col-span-3 h-full">
            <img 
              src={property.images[0]} 
              alt={property.title} 
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
            />
          </div>
          <div className="hidden md:flex flex-col gap-4 h-full">
            <img 
              src={property.images[1]} 
              alt={`${property.title} - Detalhe 1`} 
              className="w-full h-1/2 object-cover hover:scale-105 transition-transform duration-700 rounded-tr-3xl"
            />
            <img 
              src={property.images[2]} 
              alt={`${property.title} - Detalhe 2`} 
              className="w-full h-1/2 object-cover hover:scale-105 transition-transform duration-700 rounded-br-3xl"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            {/* Key Features */}
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm flex flex-wrap justify-between gap-6">
              <div className="flex flex-col items-center gap-2">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <Maximize className="w-6 h-6 text-primary" />
                </div>
                <span className="text-gray-500 text-sm font-medium">Área Útil</span>
                <span className="text-xl font-bold text-gray-900">{property.area}m²</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <Bed className="w-6 h-6 text-primary" />
                </div>
                <span className="text-gray-500 text-sm font-medium">Quartos</span>
                <span className="text-xl font-bold text-gray-900">{property.bedrooms}</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <Bath className="w-6 h-6 text-primary" />
                </div>
                <span className="text-gray-500 text-sm font-medium">Banheiros</span>
                <span className="text-xl font-bold text-gray-900">{property.bathrooms}</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <Car className="w-6 h-6 text-primary" />
                </div>
                <span className="text-gray-500 text-sm font-medium">Vagas</span>
                <span className="text-xl font-bold text-gray-900">{property.garage}</span>
              </div>
            </div>

            {/* Description */}
            <div>
              <h2 className="text-2xl font-display font-bold text-gray-900 mb-6">Sobre o Imóvel</h2>
              <div className="prose prose-lg text-gray-600 max-w-none">
                <p className="leading-relaxed">{property.description}</p>
              </div>
            </div>

            {/* Features List */}
            <div>
              <h2 className="text-2xl font-display font-bold text-gray-900 mb-6">Características e Lazer</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {property.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                      <Check className="w-4 h-4 text-green-600" />
                    </div>
                    <span className="text-gray-700 font-medium">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar / CTA */}
          <div className="lg:col-span-1">
            <div className="sticky top-32 bg-white p-8 rounded-3xl border border-gray-100 shadow-xl shadow-gray-200/50">
              <h3 className="text-xl font-display font-bold text-gray-900 mb-2">Ficou interessado?</h3>
              <p className="text-gray-500 mb-8">Fale diretamente comigo para agendar uma visita ou tirar dúvidas sobre este imóvel.</p>
              
              <div className="flex items-center gap-4 mb-8 pb-8 border-b border-gray-100">
                <img 
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200" 
                  alt="Moisés Melo" 
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div>
                  <p className="font-bold text-gray-900">Moisés Melo</p>
                  <p className="text-sm text-primary font-medium">Broker</p>
                </div>
              </div>

              <a
                href={`https://wa.me/5583996108531?text=Olá!%20Tenho%20interesse%20no%20imóvel:%20${property.title}%20(${formatPrice(property.price)}).`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all shadow-lg shadow-[#25D366]/30 hover:-translate-y-1"
              >
                Falar no WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>

      <Footer />
      <WhatsAppButton />
    </main>
  );
}
