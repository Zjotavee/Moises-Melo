import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { Award, CheckCircle2, Star, TrendingUp, Shield, Briefcase, Target, Zap, LineChart, ChevronLeft } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

const features = [
  {
    icon: Target,
    title: 'Atendimento Personalizado',
    description: 'Não trabalho com volume, trabalho com exclusividade. Cada cliente recebe um atendimento sob medida, focado em entender profundamente seu estilo de vida, necessidades familiares e objetivos financeiros antes de qualquer apresentação de imóvel.',
  },
  {
    icon: Shield,
    title: 'Negociação Estratégica',
    description: 'Atuo como seu representante legal e estratégico na mesa de negociação. Meu objetivo é proteger o seu patrimônio, garantindo as melhores condições de compra ou venda, sempre com foco no melhor retorno sobre o investimento (ROI).',
  },
  {
    icon: LineChart,
    title: 'Inteligência de Mercado',
    description: 'Acompanhamento constante das tendências imobiliárias de Campina Grande. Ofereço dados reais sobre valorização por bairro, liquidez de condomínios e oportunidades off-market (imóveis que não estão anunciados publicamente).',
  },
  {
    icon: Zap,
    title: 'Agilidade e Resolução',
    description: 'Seu tempo é o seu ativo mais valioso. Simplifico toda a burocracia, desde a aprovação de crédito até a assinatura da escritura, com um processo ágil, transparente e comunicação direta via WhatsApp.',
  },
];

export default function Sobre() {
  return (
    <main className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      
      <div className="pt-24 pb-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <Link href="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-primary font-medium mb-6 transition-colors">
          <ChevronLeft className="w-4 h-4" />
          Voltar para a Home
        </Link>

        {/* Expanded About Content */}
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100 mb-12">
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
                  Entendo que a aquisição de um imóvel de alto padrão ou a realocação de investimentos imobiliários exige precisão, análise de dados, conhecimento profundo do mercado local e, acima de tudo, <strong>confiança e discrição</strong>. Minha missão é transformar a busca pelo imóvel perfeito em uma experiência fluida, segura e totalmente personalizada, protegendo o seu tempo e o seu dinheiro.
                </p>
                <p>
                  Com mais de 10 anos de mercado, construí uma rede de contatos sólida que me permite acessar oportunidades exclusivas (off-market) antes mesmo de chegarem ao público geral.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Expanded Diferenciais Content */}
        <div className="text-center max-w-3xl mx-auto mb-16 mt-24">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">
            Minha <span className="text-primary">Metodologia</span> de Trabalho
          </h2>
          <p className="text-lg text-gray-600">
            Diferente de um corretor tradicional, o broker imobiliário atua como um consultor estratégico focado exclusivamente nos seus interesses.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
                <feature.icon className="w-7 h-7 text-primary group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed text-lg">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <a
            href="https://wa.me/5583996108531?text=Olá%20Moisés,%20li%20sobre%20sua%20metodologia%20e%20gostaria%20de%20agendar%20uma%20consultoria."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-gray-900 hover:bg-gray-800 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all shadow-xl shadow-gray-900/20 hover:-translate-y-1"
          >
            Agendar uma consultoria agora
          </a>
        </div>
      </div>

      <Footer />
      <WhatsAppButton />
    </main>
  );
}
