import Head from 'next/head';
import HeroSection from '../components/HeroSection';
import ProductGrid from '../components/ProductGrid';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { motion } from 'framer-motion';

// Sample product data
const featuredProducts = [
  {
    id: '1',
    name: 'Slim Fit Cotton Shirt',
    price: 49.99,
    image: '/images/products/shirt-1.jpg',
    category: 'Shirts',
    isNew: true,
    isSale: false,
    colors: ['White', 'Black', 'Navy'],
    rating: 4.5,
  },
  {
    id: '2',
    name: 'Relaxed Linen Pants',
    price: 69.99,
    originalPrice: 89.99,
    image: '/images/products/pants-1.jpg',
    category: 'Pants',
    isNew: false,
    isSale: true,
    colors: ['Beige', 'Olive', 'Black'],
    rating: 4.8,
  },
  {
    id: '3',
    name: 'Premium Wool Sweater',
    price: 79.99,
    image: '/images/products/sweater-1.jpg',
    category: 'Sweaters',
    isNew: true,
    isSale: false,
    colors: ['Gray', 'Burgundy', 'Navy'],
    rating: 4.3,
  },
  {
    id: '4',
    name: 'Classic Denim Jacket',
    price: 89.99,
    image: '/images/products/jacket-1.jpg',
    category: 'Jackets',
    isNew: false,
    isSale: false,
    colors: ['Blue', 'Black', 'Washed'],
    rating: 4.6,
  },
  {
    id: '5',
    name: 'Structured Blazer',
    price: 129.99,
    originalPrice: 159.99,
    image: '/images/products/blazer-1.jpg',
    category: 'Formal',
    isNew: false,
    isSale: true,
    colors: ['Black', 'Navy', 'Gray'],
    rating: 4.7,
  },
  {
    id: '6',
    name: 'Organic Cotton T-Shirt',
    price: 29.99,
    image: '/images/products/tshirt-1.jpg',
    category: 'T-Shirts',
    isNew: true,
    isSale: false,
    colors: ['White', 'Black', 'Gray', 'Green'],
    rating: 4.4,
  },
  {
    id: '7',
    name: 'High-Rise Skinny Jeans',
    price: 79.99,
    image: '/images/products/jeans-1.jpg',
    category: 'Jeans',
    isNew: false,
    isSale: false,
    colors: ['Blue', 'Black', 'Gray'],
    rating: 4.5,
  },
  {
    id: '8',
    name: 'Oversized Hoodie',
    price: 59.99,
    originalPrice: 79.99,
    image: '/images/products/hoodie-1.jpg',
    category: 'Hoodies',
    isNew: false,
    isSale: true,
    colors: ['Black', 'Gray', 'Olive'],
    rating: 4.6,
  }
];

// Sample collections data
const collections = [
  {
    id: 1,
    title: 'Summer Essentials',
    image: '/images/collections/summer.jpg',
    url: '/collections/summer',
  },
  {
    id: 2,
    title: 'Workwear Edit',
    image: '/images/collections/workwear.jpg',
    url: '/collections/workwear',
  },
  {
    id: 3,
    title: 'Sustainable Styles',
    image: '/images/collections/sustainable.jpg',
    url: '/collections/sustainable',
  }
];

export default function Home() {
  return (
    <>
      <Head>
        <title>Clothify | Modern Fashion for Everyone</title>
        <meta name="description" content="Discover the latest in modern fashion with our curated collection of high-quality clothing and accessories." />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Navbar />

      <main>
        <HeroSection
          title="Elevate Your Style With Modern Essentials"
          subtitle="Discover our handcrafted collection of premium clothing designed for comfort and style in your everyday life."
          primaryCta={{ text: "Shop New Arrivals", url: "/new-arrivals" }}
          secondaryCta={{ text: "Explore Collections", url: "/collections" }}
          image="/images/hero-image.jpg"
        />

        {/* Featured Products Section */}
        <section className="py-16 md:py-20 bg-surface">
          <ProductGrid 
            products={featuredProducts} 
            title="Featured Products" 
            subtitle="Our most popular styles this season"
            isLoading={false}
          />
        </section>

        {/* Collections Section */}
        <section className="py-16 md:py-20">
          <div className="container-custom">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-display mb-4">Shop by Collection</h2>
              <p className="text-text-secondary text-lg max-w-xl mx-auto">
                Explore our curated collections designed for every occasion
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
              {collections.map((collection) => (
                <motion.div
                  key={collection.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: collection.id * 0.1 }}
                  className="relative rounded-2xl overflow-hidden group"
                >
                  <div className="aspect-[4/5] relative">
                    <div className="absolute inset-0 bg-black/40 z-10 transition-opacity group-hover:bg-black/30" />
                    <img
                      src={collection.image}
                      alt={collection.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8 z-20">
                    <h3 className="text-white text-2xl md:text-3xl font-display mb-4">{collection.title}</h3>
                    <a 
                      href={collection.url}
                      className="inline-block bg-white/90 hover:bg-white text-primary font-medium py-2.5 px-5 rounded-md transition-colors"
                    >
                      Explore Collection
                    </a>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Quality Banner */}
        <section className="py-16 bg-secondary/5">
          <div className="container-custom">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="flex flex-col items-center"
              >
                <div className="bg-secondary/10 w-16 h-16 flex items-center justify-center rounded-full mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2">Premium Quality</h3>
                <p className="text-text-secondary">Crafted with the finest materials for lasting comfort and style</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="flex flex-col items-center"
              >
                <div className="bg-secondary/10 w-16 h-16 flex items-center justify-center rounded-full mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2">Fair Pricing</h3>
                <p className="text-text-secondary">Exceptional value with transparent pricing and no hidden costs</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="flex flex-col items-center"
              >
                <div className="bg-secondary/10 w-16 h-16 flex items-center justify-center rounded-full mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2">Worldwide Shipping</h3>
                <p className="text-text-secondary">Fast, reliable delivery to over 50 countries with easy tracking</p>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
} 