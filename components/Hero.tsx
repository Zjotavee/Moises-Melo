'use client';

import { motion } from 'motion/react';
import { Phone, ArrowRight } from 'lucide-react';

export default function Hero() {
  const whatsappLink = "https://wa.me/5583996108531?text=CHEGOU%20MINHA%20HORA!!%20QUERO%20UM%20IMOVEL";

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/50 z-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-white z-20" />
        <img
          src="https://i.ibb.co/mVscCtkL/Whats-App-Image-2026-03-20-at-18-15-15.jpg"
          alt="Luxury Real Estate"
          className="w-full h-full object-cover object-center scale-105"
        />
      </div>

      <div className="relative z-30 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="max-w-4xl"
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold text-white mb-6 leading-tight tracking-tight text-balance">
            Seu imóvel em <span className="text-primary">primeiro lugar</span>
          </h1>
          <p className="text-lg md:text-2xl text-gray-200 mb-12 font-light max-w-3xl mx-auto">
            Consultoria imobiliária estratégica com atendimento personalizado e foco em resultados.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-full font-semibold text-lg flex items-center justify-center gap-2 transition-all shadow-lg hover:-translate-y-0.5"
            >
              <Phone className="w-5 h-5" />
              Falar no WhatsApp
            </a>
            <a
              href="#imoveis"
              className="w-full sm:w-auto bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-full font-semibold text-lg flex items-center justify-center gap-2 transition-all hover:-translate-y-0.5"
            >
              Ver imóveis
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
