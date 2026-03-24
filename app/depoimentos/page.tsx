import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { ChevronLeft, Star, Quote } from 'lucide-react';
import Link from 'next/link';

const testimonials = [
  {
    name: 'Roberto Almeida',
    role: 'Empresário e Investidor',
    content: 'A consultoria do Moisés foi um divisor de águas. Ele não apenas encontrou a casa perfeita no Mirante, mas conduziu uma negociação que me economizou tempo e garantiu um ROI excelente. O acesso a imóveis off-market fez toda a diferença.',
    rating: 5,
  },
  {
    name: 'Dra. Camila Vasconcelos',
    role: 'Médica Cirurgiã',
    content: 'Com uma rotina exaustiva, eu precisava de alguém que resolvesse tudo por mim. O Moisés entendeu exatamente o que eu buscava em um apartamento no Catolé. A agilidade, a blindagem jurídica e o sigilo absoluto me deram total tranquilidade.',
    rating: 5,
  },
  {
    name: 'Fernando Costa',
    role: 'Diretor Executivo',
    content: 'Profissionalismo impecável. O dossiê completo sobre a valorização da região e a análise de liquidez do imóvel me deram a segurança necessária para fechar o negócio. Recomendo de olhos fechados para quem busca alto padrão.',
    rating: 5,
  },
  {
    name: 'Juliana e Marcos',
    role: 'Empresários Locais',
    content: 'Encontrar a casa dos sonhos para nossa família parecia impossível até conhecermos o Moisés. A curadoria foi tão precisa que visitamos apenas 3 imóveis antes de tomar a decisão. O atendimento é realmente exclusivo e diferenciado.',
    rating: 5,
  },
  {
    name: 'Dr. Henrique Assis',
    role: 'Advogado Tributarista',
    content: 'Como advogado, sou extremamente exigente com a documentação e a segurança jurídica de qualquer transação. A equipe do Moisés entregou um trabalho irretocável, mitigando qualquer risco na aquisição do meu novo escritório.',
    rating: 5,
  },
  {
    name: 'Família Medeiros',
    role: 'Investidores',
    content: 'Já realizamos três operações imobiliárias com o Moisés. A visão estratégica dele sobre o mercado de Campina Grande nos ajudou a realocar nosso portfólio com uma rentabilidade muito acima da média.',
    rating: 5,
  }
];

export default function DepoimentosPage() {
  return (
    <main className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      
      <div className="pt-24 pb-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <Link href="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-primary font-medium mb-6 transition-colors">
          <ChevronLeft className="w-4 h-4" />
          Voltar para a Home
        </Link>

        <div className="mb-16 text-center max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-4">
            Histórias de <span className="text-primary">Sucesso</span>
          </h1>
          <p className="text-xl text-gray-600">
            Resultados reais de quem confiou no meu trabalho para realizar grandes negócios e proteger seu patrimônio em Campina Grande.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col h-full"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-primary fill-primary" />
                ))}
              </div>
              <Quote className="w-10 h-10 text-primary/20 mb-4" />
              <p className="text-gray-600 leading-relaxed mb-8 flex-grow text-lg">
                "{testimonial.content}"
              </p>
              <div>
                <p className="font-bold text-gray-900 text-lg">{testimonial.name}</p>
                <p className="text-sm text-primary font-medium">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center bg-white p-12 rounded-3xl shadow-sm border border-gray-100">
          <h2 className="text-3xl font-display font-bold text-gray-900 mb-4">
            Pronto para ser o próximo caso de sucesso?
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Agende uma consultoria e descubra como posso ajudar você a encontrar o imóvel ideal ou realizar o melhor investimento.
          </p>
          <a
            href="https://wa.me/5583996108531?text=Olá%20Moisés,%20li%20os%20depoimentos%20e%20gostaria%20de%20agendar%20uma%20consultoria."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-gray-900 hover:bg-gray-800 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all shadow-xl shadow-gray-900/20 hover:-translate-y-1"
          >
            Falar com Moisés Melo
          </a>
        </div>
      </div>

      <Footer />
      <WhatsAppButton />
    </main>
  );
}
