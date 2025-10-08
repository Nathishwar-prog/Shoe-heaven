import type { Shoe } from './types';

export const SHOES: Shoe[] = [
  {
    id: 1,
    name: 'Classic Runner',
    price: 120.00,
    imageUrl: 'https://picsum.photos/id/21/400/300',
    category: 'Running',
    stock: 10,
  },
  {
    id: 2,
    name: 'Urban Walker',
    price: 85.50,
    imageUrl: 'https://picsum.photos/id/180/400/300',
    category: 'Casual',
    stock: 15,
  },
  {
    id: 3,
    name: 'Trail Blazer',
    price: 150.75,
    imageUrl: 'https://picsum.photos/id/1074/400/300',
    category: 'Hiking',
    stock: 5, // Low stock example
  },
  {
    id: 4,
    name: 'Formal Loafer',
    price: 210.00,
    imageUrl: 'https://picsum.photos/id/1060/400/300',
    category: 'Formal',
    stock: 8,
  },
  {
    id: 5,
    name: 'Suede Sneaker',
    price: 95.00,
    imageUrl: 'https://picsum.photos/id/1080/400/300',
    category: 'Casual',
    stock: 0, // Out of stock example
  },
  {
    id: 6,
    name: 'All-Weather Boot',
    price: 180.25,
    imageUrl: 'https://picsum.photos/id/1039/400/300',
    category: 'Boots',
    stock: 12,
  },
];