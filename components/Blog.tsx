'use client';

import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

const posts = [
  {
    title: 'Onde Investir em Campina Grande: Guia Definitivo dos Bairros Mais Valorizados',
    excerpt: 'Análise detalhada sobre o Mirante, Catolé e Alto Branco. Descubra quais regiões apresentam o maior potencial de valorização por metro quadrado para os próximos 5 anos e onde alocar seu capital com segurança.',
    date: '15 Mar 2024',
    image: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&q=80&w=800',
    category: 'Investimento',
  },
  {
    title: 'Por que o Mercado de Alto Padrão Continua em Alta Mesmo em Cenários de Incerteza?',
    excerpt: 'Entenda a resiliência dos imóveis de luxo. Dados recentes mostram que propriedades exclusivas em condomínios fechados funcionam como um porto seguro contra a inflação e oscilações econômicas.',
    date: '10 Mar 2024',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=800',
    category: 'Mercado',
  },
  {
    title: 'Checklist Jurídico: O Que Você Precisa Saber Antes de Assinar um Contrato de Compra e Venda',
    excerpt: 'Evite dores de cabeça milionárias. Um passo a passo elaborado por especialistas sobre certidões, análise de matrícula, due diligence imobiliária e os cuidados essenciais na hora de fechar negócio.',
    date: '05 Mar 2024',
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=800',
    category: 'Guia Jurídico',
  },
];

export default function Blog() {
  return (
    <section id="blog" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4"
            >
              Blog & <span className="text-primary">Insights</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-lg text-gray-600"
            >
              Conteúdos exclusivos sobre o mercado imobiliário, dicas de investimento e guias para facilitar sua jornada.
            </motion.p>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="hidden md:block"
          >
            <Link
              href="/blog"
              className="flex items-center gap-2 text-primary font-semibold hover:text-primary-dark transition-colors"
            >
              Ver todos os artigos
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <Link href="/blog" key={index}>
              <motion.article
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group cursor-pointer h-full flex flex-col"
              >
                <div className="relative h-64 mb-6 overflow-hidden rounded-3xl shrink-0">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-1.5 rounded-full text-xs font-bold text-gray-900 tracking-wider uppercase">
                    {post.category}
                  </div>
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                  <time>{post.date}</time>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-gray-600 line-clamp-2 mb-4 flex-grow">
                  {post.excerpt}
                </p>
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary group-hover:text-primary-dark transition-colors mt-auto">
                  Ler artigo completo
                  <ArrowRight className="w-4 h-4" />
                </span>
              </motion.article>
            </Link>
          ))}
        </div>
        
        <div className="mt-12 text-center md:hidden">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-primary font-semibold hover:text-primary-dark transition-colors"
          >
            Ver todos os artigos
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
