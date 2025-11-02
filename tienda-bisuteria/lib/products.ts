import { Product } from '@/types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Collar de Perlas Elegante',
    description: 'Hermoso collar de perlas cultivadas con cierre de plata. Perfecto para ocasiones especiales.',
    price: 89.99,
    category: 'Collares',
    image: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
    featured: true,
  },
  {
    id: '2',
    name: 'Aretes de Cristal Rosa',
    description: 'Aretes colgantes con cristales rosados que capturan la luz de manera espectacular.',
    price: 45.50,
    category: 'Aretes',
    image: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
    featured: true,
  },
  {
    id: '3',
    name: 'Pulsera Dorada Minimalista',
    description: 'Pulsera de cadena dorada con diseño minimalista y elegante.',
    price: 35.00,
    category: 'Pulseras',
    image: 'linear-gradient(135deg, #ffd89b 0%, #19547b 100%)',
    featured: true,
  },
  {
    id: '4',
    name: 'Anillo de Compromiso Vintage',
    description: 'Anillo con diseño vintage, piedra central y detalles en oro rosa.',
    price: 125.00,
    category: 'Anillos',
    image: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    featured: true,
  },
  {
    id: '5',
    name: 'Set de Aretes y Collar',
    description: 'Conjunto coordinado de aretes y collar con piedras azules.',
    price: 95.00,
    category: 'Sets',
    image: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
  },
  {
    id: '6',
    name: 'Tobillera de Plata',
    description: 'Delicada tobillera de plata con dijes en forma de estrella.',
    price: 28.00,
    category: 'Tobilleras',
    image: 'linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)',
  },
  {
    id: '7',
    name: 'Collar Choker Moderno',
    description: 'Collar choker ajustable con detalles geométricos en oro.',
    price: 52.00,
    category: 'Collares',
    image: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
  },
  {
    id: '8',
    name: 'Aretes de Aro Grande',
    description: 'Aretes de aro grandes con acabado brillante, perfectos para el día a día.',
    price: 38.00,
    category: 'Aretes',
    image: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)',
  },
  {
    id: '9',
    name: 'Pulsera con Dijes',
    description: 'Pulsera de cadena con múltiples dijes personalizables.',
    price: 65.00,
    category: 'Pulseras',
    image: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
  },
  {
    id: '10',
    name: 'Anillo Apilable Set',
    description: 'Set de 3 anillos apilables en diferentes acabados.',
    price: 48.00,
    category: 'Anillos',
    image: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)',
  },
  {
    id: '11',
    name: 'Collar Largo Bohemio',
    description: 'Collar largo estilo bohemio con cuentas de colores y plumas.',
    price: 42.00,
    category: 'Collares',
    image: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
  },
  {
    id: '12',
    name: 'Aretes de Perla Clásicos',
    description: 'Aretes de perla cultivada con base de oro blanco.',
    price: 72.00,
    category: 'Aretes',
    image: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
  },
];

export const categories = [
  'Todos',
  'Collares',
  'Aretes',
  'Pulseras',
  'Anillos',
  'Sets',
  'Tobilleras',
];

export function getProductById(id: string): Product | undefined {
  return products.find(product => product.id === id);
}

export function getProductsByCategory(category: string): Product[] {
  if (category === 'Todos') return products;
  return products.filter(product => product.category === category);
}

export function getFeaturedProducts(): Product[] {
  return products.filter(product => product.featured);
}
