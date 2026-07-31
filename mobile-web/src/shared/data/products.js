export const PRODUCTS = [
  {
    id: 'iphone-16-pro-max',
    name: 'iPhone 16 Pro Max',
    family: 'Pro Max',
    description: 'Tela ampla, acabamento em titânio e autonomia para o dia inteiro.',
    price: 10499,
    originalPrice: 11299,
    condition: 'Novo',
    storage: ['256 GB', '512 GB', '1 TB'],
    colors: [
      { id: 'desert', label: 'Titânio Deserto', hex: '#B6A48C', available: true },
      { id: 'natural', label: 'Titânio Natural', hex: '#8D8B84', available: true },
      { id: 'black', label: 'Titânio Preto', hex: '#2F3032', available: true },
    ],
    badge: 'Lançamento',
    inStock: true,
    featured: true,
  },
  {
    id: 'iphone-16-pro',
    name: 'iPhone 16 Pro',
    family: 'Pro',
    description: 'Performance profissional em um formato preciso, leve e confortável.',
    price: 8499,
    originalPrice: 9199,
    condition: 'Novo',
    storage: ['128 GB', '256 GB', '512 GB'],
    colors: [
      { id: 'natural', label: 'Titânio Natural', hex: '#8D8B84', available: true },
      { id: 'white', label: 'Titânio Branco', hex: '#D8D5CE', available: true },
      { id: 'black', label: 'Titânio Preto', hex: '#2F3032', available: true },
    ],
    badge: 'Mais desejado',
    inStock: true,
    featured: true,
  },
  {
    id: 'iphone-16-plus',
    name: 'iPhone 16 Plus',
    family: 'Plus',
    description: 'Mais tela e bateria para acompanhar dias intensos sem perder leveza.',
    price: 7599,
    originalPrice: 8199,
    condition: 'Novo',
    storage: ['128 GB', '256 GB', '512 GB'],
    colors: [
      { id: 'ultramarine', label: 'Ultramarino', hex: '#59677F', available: true },
      { id: 'teal', label: 'Verde-azulado', hex: '#8AA4A0', available: true },
      { id: 'black', label: 'Preto', hex: '#222326', available: true },
    ],
    badge: 'Bateria longa',
    inStock: true,
    featured: false,
  },
  {
    id: 'iphone-16',
    name: 'iPhone 16',
    family: 'Base',
    description: 'Potência, câmera versátil e um design feito para o cotidiano.',
    price: 6499,
    originalPrice: 7199,
    condition: 'Novo',
    storage: ['128 GB', '256 GB'],
    colors: [
      { id: 'pink', label: 'Rosa', hex: '#D7B9C4', available: true },
      { id: 'white', label: 'Branco', hex: '#E4E0D8', available: true },
      { id: 'black', label: 'Preto', hex: '#222326', available: true },
    ],
    badge: 'Essencial',
    inStock: true,
    featured: true,
  },
  {
    id: 'iphone-15-plus',
    name: 'iPhone 15 Plus',
    family: 'Plus',
    description: 'Tela generosa, USB-C e autonomia para ir mais longe.',
    price: 5799,
    originalPrice: 6499,
    condition: 'Seminovo premium',
    storage: ['128 GB', '256 GB'],
    colors: [
      { id: 'blue', label: 'Azul', hex: '#B7C6CA', available: true },
      { id: 'black', label: 'Preto', hex: '#27282A', available: true },
    ],
    badge: 'Ótimo custo-benefício',
    inStock: true,
    featured: false,
  },
  {
    id: 'iphone-15',
    name: 'iPhone 15',
    family: 'Base',
    description: 'Uma escolha equilibrada, revisada e pronta para uma nova história.',
    price: 4899,
    originalPrice: 5599,
    condition: 'Seminovo premium',
    storage: ['128 GB', '256 GB'],
    colors: [
      { id: 'blue', label: 'Azul', hex: '#B7C6CA', available: true },
      { id: 'pink', label: 'Rosa', hex: '#D9C5CA', available: true },
      { id: 'black', label: 'Preto', hex: '#27282A', available: true },
    ],
    badge: 'Revisado',
    inStock: true,
    featured: true,
  },
];

export function getProductById(id) {
  return PRODUCTS.find((product) => product.id === id) ?? null;
}

export function filterProducts({ search = '', family = '' } = {}) {
  const query = search.trim().toLocaleLowerCase('pt-BR');
  return PRODUCTS.filter((product) => {
    const matchesFamily = !family || product.family === family;
    const searchable = `${product.name} ${product.description} ${product.condition}`.toLocaleLowerCase('pt-BR');
    return matchesFamily && (!query || searchable.includes(query));
  });
}

export function formatCurrency(value) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0,
  }).format(value);
}
