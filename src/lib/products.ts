export interface Product {
  id: number;
  name: string;
  category: 'Men' | 'Women' | 'Kids';
  price: number;
  images: string[];
  description: string;
  sizes: string[];
}

export const products: Product[] = [
  {
    id: 1,
    name: 'Classic Tee',
    category: 'Men',
    price: 29.99,
    images: [
      'https://picsum.photos/seed/101/600/600',
      'https://picsum.photos/seed/201/600/600',
      'https://picsum.photos/seed/301/600/600',
      'https://picsum.photos/seed/401/600/600',
    ],
    description: 'A timeless classic for everyday wear. Made from 100% premium cotton for ultimate comfort.',
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    id: 2,
    name: 'Skinny Jeans',
    category: 'Women',
    price: 89.99,
    images: [
      'https://picsum.photos/seed/102/600/600',
      'https://picsum.photos/seed/202/600/600',
      'https://picsum.photos/seed/302/600/600',
      'https://picsum.photos/seed/402/600/600',
    ],
    description: 'A perfect fit that flatters your figure. Crafted with a bit of stretch for all-day comfort.',
    sizes: ['XS', 'S', 'M', 'L'],
  },
  {
    id: 3,
    name: 'Hoodie',
    category: 'Kids',
    price: 49.99,
    images: [
      'https://picsum.photos/seed/103/600/600',
      'https://picsum.photos/seed/203/600/600',
      'https://picsum.photos/seed/303/600/600',
      'https://picsum.photos/seed/403/600/600',
    ],
    description: 'Keep your little one warm and stylish with this cozy fleece hoodie.',
    sizes: ['2T', '3T', '4T', '5T'],
  },
  {
    id: 4,
    name: 'Polo Shirt',
    category: 'Men',
    price: 45.00,
    images: [
      'https://picsum.photos/seed/104/600/600',
      'https://picsum.photos/seed/204/600/600',
      'https://picsum.photos/seed/304/600/600',
      'https://picsum.photos/seed/404/600/600',
    ],
    description: 'Smart and casual, perfect for any occasion. Breathable pique fabric.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    id: 5,
    name: 'Summer Dress',
    category: 'Women',
    price: 75.50,
    images: [
      'https://picsum.photos/seed/105/600/600',
      'https://picsum.photos/seed/205/600/600',
      'https://picsum.photos/seed/305/600/600',
      'https://picsum.photos/seed/405/600/600',
    ],
    description: 'Light and breezy for those hot summer days. Features a beautiful floral print.',
    sizes: ['S', 'M', 'L'],
  },
  {
    id: 6,
    name: 'Dinosaur Pajamas',
    category: 'Kids',
    price: 35.00,
    images: [
      'https://picsum.photos/seed/106/600/600',
      'https://picsum.photos/seed/206/600/600',
      'https://picsum.photos/seed/306/600/600',
      'https://picsum.photos/seed/406/600/600',
    ],
    description: 'Fun and comfy for a good night\'s sleep. Made with soft, organic cotton.',
    sizes: ['2T', '3T', '4T', '5T'],
  },
  {
    id: 7,
    name: 'Chino Shorts',
    category: 'Men',
    price: 39.99,
    images: [
      'https://picsum.photos/seed/107/600/600',
      'https://picsum.photos/seed/207/600/600',
      'https://picsum.photos/seed/307/600/600',
      'https://picsum.photos/seed/407/600/600',
    ],
    description: 'Stylish and comfortable for a relaxed look. Perfect for warm weather.',
    sizes: ['30', '32', '34', '36', '38'],
  },
  {
    id: 8,
    name: 'Blouse',
    category: 'Women',
    price: 55.00,
    images: [
      'https://picsum.photos/seed/108/600/600',
      'https://picsum.photos/seed/208/600/600',
      'https://picsum.photos/seed/308/600/600',
      'https://picsum.photos/seed/408/600/600',
    ],
    description: 'An elegant top for work or a night out. Features delicate lace detailing.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
  }
];

// This is a placeholder for a single image property that some components might still use.
// We are migrating to the `images` array for multi-image support.
export const productsWithSingleImage = products.map(p => ({ ...p, image: p.images[0] }));
