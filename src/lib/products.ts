export interface Product {
  id: number;
  name: string;
  category: 'Men' | 'Women' | 'Kids';
  price: number;
  image: string;
  description: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: 'Classic Tee',
    category: 'Men',
    price: 29.99,
    image: 'https://picsum.photos/seed/101/600/600',
    description: 'A timeless classic for everyday wear.'
  },
  {
    id: 2,
    name: 'Skinny Jeans',
    category: 'Women',
    price: 89.99,
    image: 'https://picsum.photos/seed/102/600/600',
    description: 'A perfect fit that flatters your figure.'
  },
  {
    id: 3,
    name: 'Hoodie',
    category: 'Kids',
    price: 49.99,
    image: 'https://picsum.photos/seed/103/600/600',
    description: 'Keep your little one warm and stylish.'
  },
  {
    id: 4,
    name: 'Polo Shirt',
    category: 'Men',
    price: 45.00,
    image: 'https://picsum.photos/seed/104/600/600',
    description: 'Smart and casual, perfect for any occasion.'
  },
  {
    id: 5,
    name: 'Summer Dress',
    category: 'Women',
    price: 75.50,
    image: 'https://picsum.photos/seed/105/600/600',
    description: 'Light and breezy for those hot summer days.'
  },
  {
    id: 6,
    name: 'Dinosaur Pajamas',
    category: 'Kids',
    price: 35.00,
    image: 'https://picsum.photos/seed/106/600/600',
    description: 'Fun and comfy for a good night\'s sleep.'
  },
  {
    id: 7,
    name: 'Chino Shorts',
    category: 'Men',
    price: 39.99,
    image: 'https://picsum.photos/seed/107/600/600',
    description: 'Stylish and comfortable for a relaxed look.'
  },
  {
    id: 8,
    name: 'Blouse',
    category: 'Women',
    price: 55.00,
    image: 'https://picsum.photos/seed/108/600/600',
    description: 'An elegant top for work or a night out.'
  }
];
