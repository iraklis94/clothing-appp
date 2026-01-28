import { Suspense } from 'react';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import ProductGrid from '../components/ProductGrid';
import Footer from '../components/Footer';
import { motion } from 'framer-motion';

// Mock product data
const featuredProducts = [
  {
    id: '1',
    name: 'Classic White T-Shirt',
    price: 29.99,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    category: 'Men',
    isNew: true,
  },
  {
    id: '2',
    name: 'Slim Fit Jeans',
    price: 59.99,
    originalPrice: 79.99,
    image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    category: 'Men',
    isSale: true,
  },
  {
    id: '3',
    name: 'Floral Summer Dress',
    price: 49.99,
    image: 'https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    category: 'Women',
    isNew: true,
  },
  {
    id: '4',
    name: 'Leather Jacket',
    price: 129.99,
    originalPrice: 159.99,
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    category: 'Women',
    isSale: true,
  },
  {
    id: '5',
    name: 'Casual Sneakers',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    category: 'Accessories',
  },
  {
    id: '6',
    name: 'Minimalist Watch',
    price: 119.99,
    originalPrice: 149.99,
    image: 'https://images.unsplash.com/photo-1508057198894-247b23fe5ade?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    category: 'Accessories',
    isSale: true,
  },
  {
    id: '7',
    name: 'Cotton Hoodie',
    price: 69.99,
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    category: 'Men',
  },
  {
    id: '8',
    name: 'Summer Hat',
    price: 34.99,
    image: 'https://images.unsplash.com/photo-1533055640609-24b498dfd74c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    category: 'Accessories',
    isNew: true,
  }
];

// New Arrivals
const newArrivals = featuredProducts.filter(product => product.isNew);

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      
      {/* Featured Products */}
      <ProductGrid 
        title="Featured Products"
        subtitle="Discover our handpicked selection of the latest fashion trends"
        products={featuredProducts}
      />
      
      {/* New Arrivals Section */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold text-primary mb-3"
            >
              New Arrivals
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="text-gray-600 max-w-2xl mx-auto"
            >
              Be the first to shop our latest styles hot off the press
            </motion.p>
          </div>
          
          <ProductGrid products={newArrivals} />
          
          <div className="text-center mt-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <a href="/new-arrivals" className="btn-primary px-6 py-3">
                View All New Arrivals
              </a>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Promotion Banner */}
      <section className="py-16">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-secondary rounded-xl overflow-hidden"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                  Summer Sale
                </h2>
                <p className="text-lg text-white/80 mb-8">
                  Enjoy up to 50% off on selected items. Limited time offer.
                </p>
                <div>
                  <a href="/sale" className="inline-block bg-white text-secondary font-medium px-6 py-3 rounded-md hover:bg-gray-100 transition-colors">
                    Shop Now
                  </a>
                </div>
              </div>
              <div className="relative min-h-[300px] lg:min-h-full">
                <img
                  src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1050&q=80"
                  alt="Summer fashion sale"
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </section>
      
      {/* Newsletter Section */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <div className="max-w-2xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-primary mb-4">Stay Updated</h2>
              <p className="text-gray-600 mb-6">
                Subscribe to our newsletter to receive updates on new products, special offers, and fashion tips.
              </p>
              
              <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent flex-grow"
                  required
                />
                <button
                  type="submit"
                  className="btn-primary px-6 py-3 whitespace-nowrap"
                >
                  Subscribe
                </button>
              </form>
              
              <p className="text-sm text-gray-500 mt-4">
                By subscribing, you agree to our Privacy Policy and consent to receive updates.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
      
      <Footer />
    </main>
  );
} 