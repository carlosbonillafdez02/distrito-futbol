import { Product } from '@/src/types/product'

export const products: Product[] = [
  {
    id: 1,
    name: 'Midnight Oversize Tee',
    price: 34.99,
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1200&auto=format&fit=crop',
    ],
    description: 'Camiseta oversize premium.',
    categories: ['oversize'],
  },
  {
    id: 2,
    name: 'Essential White Tee',
    price: 29.99,
    images: [
      'https://images.unsplash.com/photo-1503341504253-dff4815485f1?q=80&w=1200&auto=format&fit=crop',
    ],
    description: 'Minimalismo puro.',
    categories: ['basic'],
  },
  {
    id: 3,
    name: 'Street Black Tee',
    price: 39.99,
    images: [
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=1200&auto=format&fit=crop',
    ],
    description: 'Estilo streetwear.',
    categories: ['streetwear'],
  },
]