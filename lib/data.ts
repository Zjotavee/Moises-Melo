export type PropertyType = 'Casa' | 'Apartamento' | 'Cobertura' | 'Terreno';
export type TransactionType = 'Venda' | 'Aluguel';

export interface Property {
  id: string;
  title: string;
  type: PropertyType;
  transaction: TransactionType;
  price: number;
  location: string;
  city: string;
  area: number;
  bedrooms: number;
  bathrooms: number;
  garage: number;
  images: string[];
  description: string;
  features: string[];
}

export const properties: Property[] = [
  {
    id: '1',
    title: 'Apartamento Alto Padrão no Mirante',
    type: 'Apartamento',
    transaction: 'Venda',
    price: 1850000,
    location: 'Mirante, Campina Grande',
    city: 'Campina Grande',
    area: 145,
    bedrooms: 3,
    bathrooms: 4,
    garage: 2,
    images: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1600',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1600',
      'https://images.unsplash.com/photo-1600607687931-cecebd80d6c0?auto=format&fit=crop&q=80&w=1600'
    ],
    description: 'Excelente apartamento de alto padrão no bairro Mirante, com acabamento impecável. O imóvel conta com ampla sacada com churrasqueira, living integrado, cozinha planejada e suítes espaçosas. Condomínio com infraestrutura completa de lazer.',
    features: ['Vista Panorâmica', 'Piscina Aquecida', 'Academia', 'Salão de Festas', 'Churrasqueira', 'Varanda Gourmet']
  },
  {
    id: '2',
    title: 'Casa Contemporânea em Condomínio Fechado',
    type: 'Casa',
    transaction: 'Venda',
    price: 3200000,
    location: 'Alto Branco, Campina Grande',
    city: 'Campina Grande',
    area: 380,
    bedrooms: 4,
    bathrooms: 5,
    garage: 4,
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1600',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1600',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=1600'
    ],
    description: 'Magnífica casa de arquitetura contemporânea, recém-construída em condomínio exclusivo no Alto Branco. Ambientes amplos e integrados, pé direito duplo, iluminação natural abundante. Área externa com piscina de borda infinita e espaço gourmet. Segurança 24h.',
    features: ['Piscina', 'Espaço Gourmet', 'Pé Direito Duplo', 'Automação Residencial', 'Segurança 24h']
  },
  {
    id: '3',
    title: 'Cobertura Duplex Mobiliada',
    type: 'Cobertura',
    transaction: 'Venda',
    price: 2500000,
    location: 'Catolé, Campina Grande',
    city: 'Campina Grande',
    area: 220,
    bedrooms: 3,
    bathrooms: 4,
    garage: 3,
    images: [
      'https://images.unsplash.com/photo-1600607687931-cecebd80d6c0?auto=format&fit=crop&q=80&w=1600',
      'https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&q=80&w=1600',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1600'
    ],
    description: 'Cobertura duplex espetacular no Catolé, totalmente mobiliada e decorada com muito bom gosto. Primeiro pavimento com área íntima e segundo pavimento com área social, terraço descoberto e jacuzzi. Localização privilegiada.',
    features: ['Mobiliado', 'Jacuzzi', 'Terraço', 'Ar Condicionado', 'Vista Panorâmica']
  },
  {
    id: '4',
    title: 'Apartamento Moderno no Centro',
    type: 'Apartamento',
    transaction: 'Venda',
    price: 850000,
    location: 'Centro, Campina Grande',
    city: 'Campina Grande',
    area: 95,
    bedrooms: 2,
    bathrooms: 2,
    garage: 1,
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=1600',
      'https://images.unsplash.com/photo-1502672260266-1c1e52d1590d?auto=format&fit=crop&q=80&w=1600',
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&q=80&w=1600'
    ],
    description: 'Apartamento com design moderno no centro da cidade. Totalmente reformado, com conceito aberto, piso em porcelanato e grandes janelas que garantem excelente iluminação. Próximo a todo o comércio local.',
    features: ['Reformado', 'Conceito Aberto', 'Localização Central', 'Pet Friendly']
  },
  {
    id: '5',
    title: 'Casa de Alto Padrão no Serraville',
    type: 'Casa',
    transaction: 'Venda',
    price: 1450000,
    location: 'Serraville, Campina Grande',
    city: 'Campina Grande',
    area: 250,
    bedrooms: 4,
    bathrooms: 3,
    garage: 4,
    images: [
      'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&q=80&w=1600',
      'https://images.unsplash.com/photo-1588880331179-bc9b93a8cb65?auto=format&fit=crop&q=80&w=1600',
      'https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&q=80&w=1600'
    ],
    description: 'Excelente casa no condomínio Serraville. Acabamento premium, área de lazer privativa com piscina e churrasqueira. Condomínio com infraestrutura completa e muita segurança para sua família.',
    features: ['Piscina Privativa', 'Churrasqueira', 'Condomínio Fechado', 'Segurança 24h', 'Área Verde']
  },
  {
    id: '6',
    title: 'Apartamento Compacto e Funcional',
    type: 'Apartamento',
    transaction: 'Venda',
    price: 450000,
    location: 'Prata, Campina Grande',
    city: 'Campina Grande',
    area: 65,
    bedrooms: 2,
    bathrooms: 2,
    garage: 1,
    images: [
      'https://images.unsplash.com/photo-1536376072261-38c75010e6c9?auto=format&fit=crop&q=80&w=1600',
      'https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&q=80&w=1600',
      'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&q=80&w=1600'
    ],
    description: 'Apartamento perfeito no bairro da Prata. Totalmente otimizado, com móveis planejados que aproveitam cada centímetro. Condomínio com área de lazer completa e excelente localização.',
    features: ['Móveis Planejados', 'Varanda', 'Área de Lazer', 'Academia', 'Fechadura Eletrônica']
  }
];
