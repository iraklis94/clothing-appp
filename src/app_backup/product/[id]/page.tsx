import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import Navbar from '../../../components/Navbar';
import Footer from '../../../components/Footer';
import ProductGrid from '../../../components/ProductGrid';
import { FiHeart, FiShoppingCart, FiShare2, FiChevronRight } from 'react-icons/fi';

// Mock product data - in a real app, this would come from an API or database
const products = [
  {
    id: '1',
    name: 'Classic White T-Shirt',
    price: 29.99,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    category: 'Men',
    isNew: true,
    description: 'This classic white t-shirt is a wardrobe essential. Made with premium cotton for maximum comfort and durability. Perfect for everyday wear.',
    details: [
      'Premium 100% cotton material',
      'Regular fit',
      'Crew neck',
      'Short sleeves',
      'Machine washable'
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: ['White', 'Black', 'Gray', 'Navy'],
    rating: 4.5,
    reviewCount: 127
  },
  {
    id: '2',
    name: 'Slim Fit Jeans',
    price: 59.99,
    originalPrice: 79.99,
    image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    category: 'Men',
    isSale: true,
    description: 'These slim fit jeans offer both style and comfort. Made with premium denim with just the right amount of stretch. Perfect for any casual occasion.',
    details: [
      'Premium stretch denim',
      'Slim fit',
      'Five-pocket styling',
      'Button and zip fly',
      'Machine washable'
    ],
    sizes: ['28', '30', '32', '34', '36', '38'],
    colors: ['Blue', 'Black', 'Gray'],
    rating: 4.2,
    reviewCount: 85
  },
  // ... more products
];

// Mock related products
const relatedProducts = products.filter(product => product.id !== '1').slice(0, 4);

export default function ProductPage({ params }: { params: { id: string } }) {
  // Find the product based on the ID
  const product = products.find(p => p.id === params.id);
  
  // If product not found, show 404 error
  if (!product) {
    notFound();
  }

  const discount = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) 
    : 0;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price);
  };

  return (
    <>
      <Navbar />
      
      <main className="pt-8 pb-16">
        <div className="container-custom">
          {/* Breadcrumbs */}
          <nav className="flex items-center text-sm text-gray-500 mb-8">
            <Link href="/" className="hover:text-secondary transition-colors">
              Home
            </Link>
            <FiChevronRight className="mx-2" size={14} />
            <Link href={`/${product.category.toLowerCase()}`} className="hover:text-secondary transition-colors">
              {product.category}
            </Link>
            <FiChevronRight className="mx-2" size={14} />
            <span className="text-gray-900 font-medium">{product.name}</span>
          </nav>
          
          {/* Product Details */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            {/* Product Images */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="relative aspect-square rounded-lg overflow-hidden bg-gray-100">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover"
                  priority
                />
                
                {/* Badges */}
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  {product.isNew && (
                    <span className="bg-secondary text-white text-xs font-medium px-2 py-1 rounded">
                      NEW
                    </span>
                  )}
                  {product.isSale && (
                    <span className="bg-accent text-white text-xs font-medium px-2 py-1 rounded">
                      {discount}% OFF
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
            
            {/* Product Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-3xl md:text-4xl font-bold text-primary mb-4">
                {product.name}
              </h1>
              
              <div className="flex items-center gap-1 mb-4">
                {/* Stars */}
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg
                    key={i}
                    className={`w-5 h-5 ${
                      i < Math.floor(product.rating) 
                        ? 'text-yellow-400' 
                        : i < product.rating 
                        ? 'text-yellow-300' 
                        : 'text-gray-300'
                    }`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
                <span className="text-sm text-gray-600 ml-2">
                  {product.rating} ({product.reviewCount} reviews)
                </span>
              </div>
              
              <div className="flex items-center gap-3 mb-6">
                <span className="text-2xl font-bold text-primary">
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice && (
                  <span className="text-lg text-gray-500 line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
                {product.isSale && (
                  <span className="bg-accent/10 text-accent text-sm font-medium px-2 py-1 rounded-full">
                    Save {formatPrice(product.originalPrice! - product.price)}
                  </span>
                )}
              </div>
              
              <p className="text-gray-600 mb-8">
                {product.description}
              </p>
              
              {/* Size Selection */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-medium text-gray-800">Size</span>
                  <button className="text-sm text-secondary hover:underline">
                    Size Guide
                  </button>
                </div>
                <div className="flex flex-wrap gap-3">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      className="w-12 h-12 flex items-center justify-center rounded-md border border-gray-300 text-gray-700 hover:border-secondary hover:text-secondary transition-colors"
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Color Selection */}
              <div className="mb-8">
                <span className="font-medium text-gray-800 block mb-3">Color</span>
                <div className="flex flex-wrap gap-3">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      className="px-4 py-2 rounded-md border border-gray-300 text-gray-700 hover:border-secondary hover:text-secondary transition-colors"
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Add to Cart */}
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex-1 bg-secondary text-white font-medium py-3 px-6 rounded-md hover:bg-secondary/90 transition-colors flex items-center justify-center gap-2"
                >
                  <FiShoppingCart size={18} />
                  <span>Add to Cart</span>
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-12 h-12 flex items-center justify-center rounded-md border border-gray-300 text-gray-700 hover:border-secondary hover:text-secondary transition-colors"
                >
                  <FiHeart size={20} />
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-12 h-12 flex items-center justify-center rounded-md border border-gray-300 text-gray-700 hover:border-secondary hover:text-secondary transition-colors"
                >
                  <FiShare2 size={20} />
                </motion.button>
              </div>
              
              {/* Product Details */}
              <div className="border-t border-gray-200 pt-6">
                <h3 className="font-medium text-lg mb-4">Product Details</h3>
                <ul className="space-y-2">
                  {product.details.map((detail, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-secondary mt-1">•</span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
          
          {/* Related Products */}
          <div className="border-t border-gray-200 pt-12">
            <h2 className="text-2xl font-bold text-primary mb-8">You May Also Like</h2>
            <ProductGrid products={relatedProducts} />
          </div>
        </div>
      </main>
      
      <Footer />
    </>
  );
} 