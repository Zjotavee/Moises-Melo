import { ArrowRight, Star, Award } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function AboutBroker() {
  return (
    <section id="sobre" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Image Side */}
          <div className="w-full lg:w-1/2 relative">
            <div className="relative aspect-[4/5] max-w-md mx-auto lg:mx-0 rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="https://i.ibb.co/SX9njLM9/Chat-GPT-Image-23-de-mar-de-2026-12-29-02.png"
                alt="Moisés Melo"
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                <h3 className="text-3xl font-display font-bold mb-1">Moisés Melo</h3>
                <p className="text-lg text-primary font-medium mb-4">Broker Imobiliário • CRECI 12758-F</p>
                
                <div className="pt-4 border-t border-white/20">
                  <div className="flex items-center gap-4 mb-3">
                    <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center shrink-0">
                      <Star className="w-5 h-5 text-primary fill-primary" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-white leading-none">10+</p>
                      <p className="text-sm text-gray-300 font-medium mt-1">Anos de mercado</p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    Centenas de negócios realizados com sucesso e sigilo absoluto.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Content Side */}
          <div className="w-full lg:w-1/2">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-6">
              <Award className="w-4 h-4" />
              Consultoria Estratégica de Alto Padrão
            </div>
            
            <h2 className="text-3xl md:text-5xl font-display font-bold text-gray-900 mb-6 leading-tight">
              Sua jornada imobiliária guiada por um <span className="text-primary">especialista</span>.
            </h2>
            
            <div className="space-y-4 text-lg text-gray-600 mb-8 leading-relaxed">
              <p>
                Como broker imobiliário em Campina Grande, minha atuação vai muito além de intermediar a compra e venda de imóveis. Eu atuo como um verdadeiro <strong>consultor de patrimônio</strong> para meus clientes.
              </p>
              <p>
                Minha missão é transformar a busca pelo imóvel perfeito em uma experiência fluida, segura e totalmente personalizada, protegendo o seu tempo e o seu dinheiro.
              </p>
            </div>

            <Link
              href="/sobre"
              className="inline-flex items-center justify-center gap-2 bg-gray-900 hover:bg-gray-800 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all shadow-xl shadow-gray-900/20 hover:-translate-y-1"
            >
              Conhecer minha trajetória e metodologia
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
