'use client';

import { motion } from 'motion/react';
import { useState } from 'react';
import { Phone, Mail, MapPin, Send, Plus, Minus } from 'lucide-react';

const faqs = [
  {
    question: 'Como funciona a consultoria imobiliária?',
    answer: 'A consultoria começa com uma reunião (presencial ou online) para entender seu momento de vida, necessidades e capacidade de investimento. A partir daí, faço uma busca ativa no mercado (incluindo imóveis off-market) e apresento apenas as opções que fazem sentido, acompanhando você até a entrega das chaves.',
  },
  {
    question: 'Você atende apenas imóveis de alto padrão?',
    answer: 'Meu foco principal é o mercado de médio e alto padrão em Campina Grande, pois é onde consigo aplicar minha inteligência de mercado com maior eficácia para proteger e rentabilizar o patrimônio dos meus clientes.',
  },
  {
    question: 'Qual a vantagem de comprar com um Broker e não direto com a construtora?',
    answer: 'A construtora quer vender o produto dela. Eu quero encontrar o melhor produto para você. Como broker independente, tenho acesso a todas as construtoras e proprietários, oferecendo uma visão imparcial, focada no seu interesse e na melhor negociação.',
  },
  {
    question: 'Você também atua na venda do meu imóvel?',
    answer: 'Sim. Realizo uma avaliação mercadológica precisa, produzo material profissional (fotos/vídeos) e utilizo estratégias de marketing direcionadas para encontrar o comprador ideal, garantindo liquidez e segurança na transação.',
  },
];

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-gray-200 py-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between text-left focus:outline-none group"
      >
        <span className="text-lg font-semibold text-gray-900 group-hover:text-primary transition-colors">
          {question}
        </span>
        <span className="ml-6 flex h-7 w-7 items-center justify-center rounded-full bg-gray-50 group-hover:bg-primary/10 transition-colors">
          {isOpen ? (
            <Minus className="h-4 w-4 text-primary" />
          ) : (
            <Plus className="h-4 w-4 text-gray-500 group-hover:text-primary transition-colors" />
          )}
        </span>
      </button>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
          className="mt-4 pr-12"
        >
          <p className="text-base text-gray-600 leading-relaxed">{answer}</p>
        </motion.div>
      )}
    </div>
  );
}

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Olá Moisés! Me chamo ${name}. ${message}`;
    const url = `https://wa.me/5583996108531?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <section id="contato" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl md:text-5xl font-display font-bold text-gray-900 mb-4"
          >
            Pronto para encontrar seu <span className="text-primary">imóvel ideal</span>?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-lg text-gray-600"
          >
            Fale comigo agora. Atendimento rápido, direto e focado no seu resultado.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col justify-center"
          >
            <div className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-gray-100 h-full">
              <h3 className="text-2xl font-bold text-gray-900 mb-8">Informações de Contato</h3>
              
              <div className="space-y-8">
                <a
                  href="https://wa.me/5583996108531?text=Olá%20Moisés,%20gostaria%20de%20conversar%20sobre%20imóveis."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 group"
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-primary transition-colors">
                    <Phone className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-1">WhatsApp Direto</p>
                    <p className="text-lg font-bold text-gray-900 group-hover:text-primary transition-colors">(83) 99610-8531</p>
                  </div>
                </a>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center shrink-0">
                    <Mail className="w-6 h-6 text-gray-600" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-1">E-mail</p>
                    <p className="text-lg font-bold text-gray-900">contato@moisesmelo.com.br</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6 text-gray-600" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-1">Atendimento</p>
                    <p className="text-lg font-bold text-gray-900">Campina Grande - PB</p>
                  </div>
                </div>
              </div>

              <div className="mt-12 pt-8 border-t border-gray-100">
                <a
                  href="https://wa.me/5583996108531?text=CHEGOU%20MINHA%20HORA!!%20QUERO%20UM%20IMOVEL"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-black hover:bg-gray-800 text-white px-8 py-4 rounded-xl font-semibold text-lg flex items-center justify-center gap-2 transition-all shadow-lg hover:-translate-y-0.5"
                >
                  <Phone className="w-5 h-5" />
                  Falar no WhatsApp Agora
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <form onSubmit={handleSubmit} className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-gray-100 h-full flex flex-col">
              <h3 className="text-2xl font-bold text-gray-900 mb-8">Envie uma mensagem</h3>
              
              <div className="space-y-6 flex-1">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">Seu Nome</label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    placeholder="Como prefere ser chamado?"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">E-mail (Opcional)</label>
                  <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    placeholder="seu@email.com"
                  />
                </div>
                
                <div className="flex-1">
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">Sua Mensagem</label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full h-full min-h-[120px] bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none"
                    placeholder="O que você está buscando?"
                  />
                </div>
              </div>
              
              <button
                type="submit"
                className="w-full mt-8 bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-xl font-semibold text-lg flex items-center justify-center gap-2 transition-all shadow-lg hover:-translate-y-0.5"
              >
                Enviar Mensagem
                <Send className="w-5 h-5" />
              </button>
            </form>
          </motion.div>
        </div>

        {/* FAQ Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="max-w-3xl mx-auto"
        >
          <div className="text-center mb-10">
            <h3 className="text-2xl md:text-3xl font-display font-bold text-gray-900 mb-4">
              Perguntas Frequentes
            </h3>
            <p className="text-gray-600">
              Tire suas dúvidas sobre o processo de consultoria imobiliária.
            </p>
          </div>
          
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
            <div className="divide-y divide-gray-100">
              {faqs.map((faq, index) => (
                <FAQItem key={index} question={faq.question} answer={faq.answer} />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
