import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { ArrowRight, ChevronLeft } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

const posts = [
  {
    title: 'Onde Investir em Campina Grande: Guia Definitivo dos Bairros Mais Valorizados',
    excerpt: 'Análise detalhada sobre o Mirante, Catolé e Alto Branco. Descubra quais regiões apresentam o maior potencial de valorização por metro quadrado para os próximos 5 anos e onde alocar seu capital com segurança.',
    content: 'O mercado imobiliário de Campina Grande tem passado por uma transformação significativa nos últimos anos. Bairros como Mirante e Catolé se consolidaram como os principais vetores de crescimento para imóveis de alto padrão. Neste artigo, analisamos os dados de valorização do metro quadrado, infraestrutura e liquidez de cada região, ajudando você a tomar a melhor decisão de investimento. O Mirante, por exemplo, continua atraindo empreendimentos com foco em exclusividade e vista panorâmica, enquanto o Catolé se destaca pela proximidade com serviços premium e shoppings.',
    date: '15 Mar 2024',
    image: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&q=80&w=800',
    category: 'Investimento',
  },
  {
    title: 'Por que o Mercado de Alto Padrão Continua em Alta Mesmo em Cenários de Incerteza?',
    excerpt: 'Entenda a resiliência dos imóveis de luxo. Dados recentes mostram que propriedades exclusivas em condomínios fechados funcionam como um porto seguro contra a inflação e oscilações econômicas.',
    content: 'Historicamente, o mercado imobiliário de alto padrão demonstra uma resiliência notável em períodos de instabilidade econômica. Imóveis exclusivos, especialmente em condomínios fechados com infraestrutura completa, são vistos por investidores como um "porto seguro". Eles não apenas protegem o capital contra a inflação, mas também oferecem uma valorização constante devido à escassez de terrenos premium e à alta demanda por qualidade de vida. Em Campina Grande, a busca por casas em condomínios horizontais cresceu mais de 30% no último ano.',
    date: '10 Mar 2024',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=800',
    category: 'Mercado',
  },
  {
    title: 'Checklist Jurídico: O Que Você Precisa Saber Antes de Assinar um Contrato de Compra e Venda',
    excerpt: 'Evite dores de cabeça milionárias. Um passo a passo elaborado por especialistas sobre certidões, análise de matrícula, due diligence imobiliária e os cuidados essenciais na hora de fechar negócio.',
    content: 'A compra de um imóvel envolve cifras significativas e, consequentemente, riscos proporcionais. Uma due diligence imobiliária bem executada é o que separa um excelente negócio de um pesadelo jurídico. Neste checklist, abordamos a importância de analisar a matrícula atualizada do imóvel, certidões negativas de débitos (municipais, estaduais e federais), histórico dos vendedores e possíveis passivos trabalhistas ou cíveis que possam recair sobre o bem. Contar com um broker que oferece assessoria jurídica integrada é fundamental para uma transação 100% segura.',
    date: '05 Mar 2024',
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=800',
    category: 'Guia Jurídico',
  },
];

export default function BlogPage() {
  return (
    <main className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      
      <div className="pt-24 pb-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <Link href="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-primary font-medium mb-6 transition-colors">
          <ChevronLeft className="w-4 h-4" />
          Voltar para a Home
        </Link>

        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-4">
            Blog & <span className="text-primary">Insights</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl">
            Artigos aprofundados, análises de mercado e guias completos para guiar seus investimentos imobiliários.
          </p>
        </div>

        <div className="space-y-12">
          {posts.map((post, index) => (
            <article key={index} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 flex flex-col md:flex-row">
              <div className="w-full md:w-2/5 h-64 md:h-auto relative">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-1.5 rounded-full text-xs font-bold text-gray-900 tracking-wider uppercase">
                  {post.category}
                </div>
              </div>
              <div className="w-full md:w-3/5 p-8 md:p-12 flex flex-col justify-center">
                <time className="text-sm text-gray-500 mb-3 block">{post.date}</time>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                  {post.title}
                </h2>
                <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                  {post.content}
                </p>
                <button className="inline-flex items-center gap-2 text-primary font-semibold hover:text-primary-dark transition-colors self-start">
                  Compartilhar artigo
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      <Footer />
      <WhatsAppButton />
    </main>
  );
}
