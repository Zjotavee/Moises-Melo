'use client';

import { motion } from 'motion/react';
import { UserCheck, TrendingUp, Zap, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const features = [
  {
    icon: UserCheck,
    title: 'Atendimento Personalizado',
    description: 'Cada cliente é único. Entendo suas necessidades para encontrar o imóvel que realmente faz sentido para o seu momento de vida.',
  },
  {
    icon: TrendingUp,
    title: 'Negociação Estratégica',
    description: 'Atuação como broker focado em resultados. Defendo seus interesses para garantir a melhor negociação e segurança jurídica.',
  },
  {
    icon: Zap,
    title: 'Atendimento Ágil',
    description: 'Fale diretamente via WhatsApp. Sem burocracia, com respostas rápidas e comunicação transparente em todas as etapas.',
  },
];

export default function Diferenciais() {
  return (
    <section id="diferenciais" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4"
          >
            Por que me escolher como seu <span className="text-primary">Broker</span>?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg text-gray-600"
          >
            Uma abordagem moderna e focada no que realmente importa: você e seu patrimônio.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
            >
              <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                <feature.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
        
        <div className="text-center">
          <Link
            href="/sobre"
            className="inline-flex items-center justify-center gap-2 text-primary font-semibold hover:text-primary-dark transition-colors"
          >
            Ver todos os diferenciais em detalhes
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
