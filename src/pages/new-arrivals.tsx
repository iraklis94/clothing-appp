import { useState } from 'react';
import Head from 'next/head';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProductGrid from '../components/ProductGrid';

// Mock products data (in a real app, this would come from an API)
const newArrivals = [
  {
    id: '1',
    name: 'Premium Cotton Classic Shirt',
    price: 79.99,
    image: '/images/products/shirt-1.jpg',
    category: 'Shirts',
    isNew: true,
    isSale: false,
  },
  {
    id: '2',
    name: 'Slim Fit Oxford Shirt',
    price: 69.99,
    image: '/images/products/shirt-2.jpg',
    category: 'Shirts',
    isNew: true,
    isSale: true,
  },
  {
    id: '3',
    name: 'Denim Jacket',
    price: 129.99,
    image: '/images/products/jacket-1.jpg',
    category: 'Jackets',
    isNew: true,
    isSale: false,
  },
  {
    id: '4',
    name: 'Leather Sneakers',
    price: 159.99,
    image: '/images/products/shoes-1.jpg',
    category: 'Shoes',
    isNew: true,
    isSale: false,
  },
  // Add more products as needed
];

export default function NewArrivals() {
  const [sortOption, setSortOption] = useState<'featured' | 'price-low-high' | 'price-high-low' | 'newest'>('newest');
  const [isLoading, setIsLoading] = useState(false);

  // Simulate loading state
  const handleSortChange = (value: typeof sortOption) => {
    setIsLoading(true);
    setSortOption(value);
    setTimeout(() => setIsLoading(false), 800);
  };

  return (
    <>
      <Head>
        <title>New Arrivals | Clothify</title>
        <meta name="description" content="Shop the latest arrivals at Clothify" />
      </Head>

      <Navbar />

      <main className="pt-28 pb-16 md:pt-32 md:pb-20">
        <div className="container-custom">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-2xl md:text-3xl font-display mb-4">
              New Arrivals
            </h1>
            <p className="text-text-secondary">
              Discover our latest collection of premium clothing
            </p>
          </div>

          {/* Sort Options */}
          <div className="flex justify-end mb-8">
            <select
              value={sortOption}
              onChange={(e) => handleSortChange(e.target.value as typeof sortOption)}
              className="px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="newest">Newest First</option>
              <option value="price-low-high">Price: Low to High</option>
              <option value="price-high-low">Price: High to Low</option>
              <option value="featured">Featured</option>
            </select>
          </div>

          {/* Products Grid */}
          <ProductGrid
            products={newArrivals}
            isLoading={isLoading}
            title="Latest Products"
          />
        </div>
      </main>

      <Footer />
    </>
  );
} 