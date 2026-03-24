'use client';

import { motion } from 'motion/react';
import { Star, Quote, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const testimonials = [
  {
    name: 'Carlos Eduardo',
    role: 'Empresário e Investidor',
    content: 'O Moisés não é apenas um corretor, é um consultor estratégico de altíssimo nível. Ele entendeu perfeitamente o meu perfil de investimento e encontrou uma oportunidade off-market no bairro Catolé que superou minhas expectativas de rentabilidade. A negociação foi rápida, blindada juridicamente e com total discrição.',
    rating: 5,
  },
  {
    name: 'Dra. Mariana Silva',
    role: 'Médica Cirurgiã',
    content: 'Com a minha rotina no hospital, eu não tinha tempo para procurar imóveis ou lidar com burocracias. O atendimento personalizado do Moisés fez toda a diferença. Ele fez uma curadoria impecável, visitou os imóveis antes de mim e me apresentou apenas o que fazia sentido. Comprei minha casa no Mirante com total tranquilidade.',
    rating: 5,
  },
  {
    name: 'Roberto Alves',
    role: 'Diretor Executivo',
    content: 'Agilidade e inteligência de mercado definem o trabalho dele. Falei com o Moisés pelo WhatsApp e, no mesmo dia, já tínhamos um dossiê completo com opções alinhadas ao meu padrão de exigência. Fechamos negócio na mesma semana com uma transparência que eu raramente vi no mercado imobiliário de Campina Grande.',
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4"
          >
            O que dizem meus <span className="text-primary">clientes</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg text-gray-600"
          >
            Resultados reais de quem confiou no meu trabalho para realizar grandes negócios e proteger seu patrimônio.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-gray-50 rounded-3xl p-8 relative border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex flex-col"
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-primary/20" />
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-gray-700 leading-relaxed mb-8 italic flex-grow">
                &quot;{testimonial.content}&quot;
              </p>
              <div className="flex items-center gap-4 mt-auto">
                <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center text-gray-500 font-bold text-lg">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <Link
            href="/depoimentos"
            className="inline-flex items-center justify-center gap-2 text-primary font-semibold hover:text-primary-dark transition-colors"
          >
            Ver mais histórias de sucesso
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
