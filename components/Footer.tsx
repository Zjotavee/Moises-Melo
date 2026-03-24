import { Instagram, Mail, MapPin, Phone } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-black text-gray-300 py-16 border-t border-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-black font-display font-bold text-xl shadow-lg">
                MM
              </div>
              <span className="font-display font-bold text-xl tracking-tight text-white">
                Moisés Melo
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Consultoria imobiliária estratégica. Transformando seus objetivos em negócios seguros e rentáveis com atendimento exclusivo.
            </p>
            <p className="text-gray-500 text-xs font-medium">
              CRECI: 12758-F
            </p>
            <div className="flex items-center gap-4">
              <a href="https://www.instagram.com/corretormoisesmelo7/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-gray-900 flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Links Rápidos */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Links Rápidos</h4>
            <ul className="space-y-4">
              <li><Link href="/" className="hover:text-primary transition-colors">Home</Link></li>
              <li><Link href="#imoveis" className="hover:text-primary transition-colors">Imóveis</Link></li>
              <li><Link href="#sobre" className="hover:text-primary transition-colors">Sobre Mim</Link></li>
              <li><Link href="#diferenciais" className="hover:text-primary transition-colors">Diferenciais</Link></li>
              <li><Link href="#blog" className="hover:text-primary transition-colors">Blog</Link></li>
            </ul>
          </div>

          {/* Especialidades */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Especialidades</h4>
            <ul className="space-y-4">
              <li><span className="text-gray-400">Compra de Imóveis</span></li>
              <li><span className="text-gray-400">Venda de Imóveis</span></li>
              <li><span className="text-gray-400">Consultoria Estratégica</span></li>
              <li><span className="text-gray-400">Avaliação Imobiliária</span></li>
              <li><span className="text-gray-400">Investimentos</span></li>
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Contato</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span className="text-sm">Campina Grande, PB</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <span className="text-sm">(83) 99610-8531</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <span className="text-sm">contato@moisesmelo.com.br</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-900 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Moisés Melo. Todos os direitos reservados.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-white transition-colors">Política de Privacidade</Link>
            <Link href="#" className="hover:text-white transition-colors">Termos de Uso</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
