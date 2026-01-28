import { useState } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import Image from 'next/image';
import { FiHeart, FiShoppingBag, FiShare2, FiChevronDown } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { GetStaticPaths, GetStaticProps } from 'next';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import ProductGrid from '../../components/ProductGrid';
import { useCart } from '../../contexts/CartContext';

// Sample products data (in a real app, this would come from an API or database)
const products = [
  {
    id: '1',
    name: 'Premium Cotton Classic Shirt',
    price: 79.99,
    originalPrice: 99.99,
    description: 'This premium cotton classic shirt offers the perfect blend of comfort and style. Made from 100% organic cotton with a structured yet relaxed fit, it\'s versatile enough for both casual and semi-formal occasions.',
    features: [
      'Made from 100% organic cotton',
      'Breathable and lightweight fabric',
      'Reinforced stitching for durability',
      'Classic collar and button placket',
      'Available in multiple colors'
    ],
    details: {
      material: '100% Organic Cotton',
      care: 'Machine wash cold, tumble dry low',
      fit: 'Regular fit, true to size',
      origin: 'Ethically made in Portugal'
    },
    images: [
      '/images/products/shirt-1.jpg',
      '/images/products/shirt-1-alt.jpg',
      '/images/products/shirt-1-alt2.jpg',
      '/images/products/shirt-1-alt3.jpg',
    ],
    colors: ['White', 'Black', 'Navy Blue', 'Light Blue', 'Olive'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    category: 'Shirts',
    isNew: true,
    isSale: true,
    rating: 4.8,
    reviewCount: 124
  },
  // Add more products here...
];

// Sample related products
const relatedProducts = [
  {
    id: '2',
    name: 'Slim Fit Oxford Shirt',
    price: 69.99,
    image: '/images/products/shirt-2.jpg',
    category: 'Shirts',
    isNew: false,
    isSale: false,
  },
  // ... other related products
];

export const getStaticPaths: GetStaticPaths = async () => {
  // In a real app, this would fetch product IDs from an API or database
  const paths = products.map((product) => ({
    params: { id: product.id },
  }));

  return {
    paths,
    fallback: 'blocking', // Show a loading state while generating new pages
  };
};

export const getStaticProps: GetStaticProps = async ({ params }) => {
  const product = products.find((p) => p.id === params?.id);

  if (!product) {
    return {
      notFound: true, // Show 404 page
    };
  }

  return {
    props: {
      product,
      relatedProducts,
    },
  };
};

interface ProductPageProps {
  product: typeof products[0];
  relatedProducts: typeof relatedProducts;
}

export default function ProductPage({ product, relatedProducts }: ProductPageProps) {
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes[2]);
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [activeTab, setActiveTab] = useState('description');
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  
  const router = useRouter();
  const { id } = router.query;
  const { dispatch } = useCart();

  // Increase/decrease quantity with boundaries
  const increaseQuantity = () => {
    if (quantity < 10) setQuantity(quantity + 1);
  };
  
  const decreaseQuantity = () => {
    if (quantity > 1) setQuantity(quantity - 1);
  };

  const addToCart = () => {
    setIsAddingToCart(true);
    dispatch({
      type: 'ADD_ITEM',
      payload: {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.images[0],
        quantity,
        size: selectedSize,
        color: selectedColor,
      },
    });
    setTimeout(() => setIsAddingToCart(false), 1000);
  };

  return (
    <>
      <Head>
        <title>{product.name} | Clothify</title>
        <meta name="description" content={product.description.substring(0, 160)} />
      </Head>

      <Navbar />

      <main className="pt-28 pb-16 md:pt-32 md:pb-20">
        <div className="container-custom">
          {/* Breadcrumb */}
          <div className="mb-6 text-sm">
            <nav className="flex" aria-label="Breadcrumb">
              <ol className="inline-flex items-center space-x-1 md:space-x-3">
                <li className="inline-flex items-center">
                  <a href="/" className="text-text-secondary hover:text-primary">
                    Home
                  </a>
                </li>
                <li>
                  <div className="flex items-center">
                    <span className="mx-2 text-text-secondary">/</span>
                    <a href={`/category/${product.category.toLowerCase()}`} className="text-text-secondary hover:text-primary">
                      {product.category}
                    </a>
                  </div>
                </li>
                <li aria-current="page">
                  <div className="flex items-center">
                    <span className="mx-2 text-text-secondary">/</span>
                    <span className="text-primary">{product.name}</span>
                  </div>
                </li>
              </ol>
            </nav>
          </div>

          {/* Product Info */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Product Images */}
            <div className="space-y-4">
              {/* Main Image */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="aspect-square relative rounded-xl overflow-hidden"
              >
                <Image 
                  src={product.images[activeImage]} 
                  alt={product.name} 
                  fill 
                  className="object-cover" 
                  priority
                />
                
                {/* Product badges */}
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  {product.isNew && (
                    <span className="bg-accent text-white text-xs font-medium px-2.5 py-1 rounded">New</span>
                  )}
                  {product.isSale && (
                    <span className="bg-secondary text-white text-xs font-medium px-2.5 py-1 rounded">Sale</span>
                  )}
                </div>
              </motion.div>
              
              {/* Thumbnail Images */}
              <div className="flex gap-3 overflow-x-auto pb-2">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    className={`relative w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                      activeImage === index ? 'border-primary' : 'border-transparent'
                    }`}
                    onClick={() => setActiveImage(index)}
                  >
                    <Image
                      src={image}
                      alt={`${product.name} thumbnail ${index + 1}`}
                      fill
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Details */}
            <div>
              <div className="mb-6">
                <h1 className="text-2xl md:text-3xl font-display mb-2">{product.name}</h1>
                <div className="flex items-end gap-2 mb-3">
                  {product.originalPrice ? (
                    <>
                      <span className="text-secondary font-medium text-2xl">${product.price.toFixed(2)}</span>
                      <span className="text-text-secondary line-through">${product.originalPrice.toFixed(2)}</span>
                      <span className="text-secondary text-sm font-medium">
                        Save ${(product.originalPrice - product.price).toFixed(2)}
                      </span>
                    </>
                  ) : (
                    <span className="text-primary font-medium text-2xl">${product.price.toFixed(2)}</span>
                  )}
                </div>
                
                <div className="flex items-center gap-2 mb-6">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <svg 
                        key={i} 
                        className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'}`} 
                        aria-hidden="true" 
                        xmlns="http://www.w3.org/2000/svg" 
                        fill="currentColor" 
                        viewBox="0 0 22 20"
                      >
                        <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z"/>
                      </svg>
                    ))}
                  </div>
                  <span className="text-text-secondary text-sm">
                    {product.rating} ({product.reviewCount} reviews)
                  </span>
                </div>
              </div>

              {/* Color Selection */}
              <div className="mb-6">
                <h2 className="text-sm font-medium mb-3">Color: <span className="text-text-primary">{selectedColor}</span></h2>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      className={`px-3 py-1.5 rounded-md border text-sm ${
                        selectedColor === color 
                          ? 'border-primary bg-primary/5 text-primary' 
                          : 'border-border hover:border-text-secondary'
                      }`}
                      onClick={() => setSelectedColor(color)}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>

              {/* Size Selection */}
              <div className="mb-8">
                <div className="flex justify-between items-center mb-3">
                  <h2 className="text-sm font-medium">Size: <span className="text-text-primary">{selectedSize}</span></h2>
                  <button className="text-primary text-sm hover:underline">Size Guide</button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      className={`w-12 h-10 rounded-md border text-sm flex items-center justify-center ${
                        selectedSize === size 
                          ? 'border-primary bg-primary/5 text-primary' 
                          : 'border-border hover:border-text-secondary'
                      }`}
                      onClick={() => setSelectedSize(size)}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-4 mb-10">
                <div className="flex items-center gap-4">
                  {/* Quantity Selector */}
                  <div className="flex items-center border border-border rounded-md">
                    <button 
                      className="w-10 h-10 flex items-center justify-center text-text-secondary hover:text-primary"
                      onClick={decreaseQuantity}
                    >
                      <span className="text-xl">-</span>
                    </button>
                    <span className="w-10 text-center">{quantity}</span>
                    <button 
                      className="w-10 h-10 flex items-center justify-center text-text-secondary hover:text-primary"
                      onClick={increaseQuantity}
                    >
                      <span className="text-xl">+</span>
                    </button>
                  </div>
                  
                  {/* Add to Cart Button */}
                  <button
                    onClick={addToCart}
                    disabled={isAddingToCart}
                    className={`w-full py-3 px-6 rounded-md text-white font-medium transition-colors ${
                      isAddingToCart
                        ? 'bg-primary/80 cursor-not-allowed'
                        : 'bg-primary hover:bg-primary/90'
                    }`}
                  >
                    {isAddingToCart ? 'Adding to Cart...' : 'Add to Cart'}
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <button className="btn-outline py-2.5 flex items-center justify-center gap-2">
                    <FiHeart className="w-4 h-4" />
                    Add to Wishlist
                  </button>
                  <button className="btn-outline py-2.5 flex items-center justify-center gap-2">
                    <FiShare2 className="w-4 h-4" />
                    Share
                  </button>
                </div>
              </div>

              {/* Product Details & Tabs */}
              <div className="border-t border-border pt-6">
                <div className="flex border-b border-border">
                  <button
                    className={`pb-3 px-1 mr-6 text-sm font-medium border-b-2 ${
                      activeTab === 'description' ? 'border-primary text-primary' : 'border-transparent'
                    }`}
                    onClick={() => setActiveTab('description')}
                  >
                    Description
                  </button>
                  <button
                    className={`pb-3 px-1 mr-6 text-sm font-medium border-b-2 ${
                      activeTab === 'details' ? 'border-primary text-primary' : 'border-transparent'
                    }`}
                    onClick={() => setActiveTab('details')}
                  >
                    Details
                  </button>
                  <button
                    className={`pb-3 px-1 text-sm font-medium border-b-2 ${
                      activeTab === 'reviews' ? 'border-primary text-primary' : 'border-transparent'
                    }`}
                    onClick={() => setActiveTab('reviews')}
                  >
                    Reviews ({product.reviewCount})
                  </button>
                </div>
                
                <div className="pt-6">
                  {activeTab === 'description' && (
                    <div>
                      <p className="mb-4 text-text-secondary">{product.description}</p>
                      <ul className="list-disc list-inside space-y-1.5 text-text-secondary">
                        {product.features.map((feature, idx) => (
                          <li key={idx}>{feature}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  
                  {activeTab === 'details' && (
                    <div className="space-y-4 text-text-secondary">
                      <div>
                        <h3 className="font-medium text-text-primary mb-1">Material</h3>
                        <p>{product.details.material}</p>
                      </div>
                      <div>
                        <h3 className="font-medium text-text-primary mb-1">Care Instructions</h3>
                        <p>{product.details.care}</p>
                      </div>
                      <div>
                        <h3 className="font-medium text-text-primary mb-1">Fit</h3>
                        <p>{product.details.fit}</p>
                      </div>
                      <div>
                        <h3 className="font-medium text-text-primary mb-1">Origin</h3>
                        <p>{product.details.origin}</p>
                      </div>
                    </div>
                  )}
                  
                  {activeTab === 'reviews' && (
                    <div className="text-center py-8">
                      <p className="text-text-secondary mb-4">Reviews will be added in a future update.</p>
                      <button className="btn-outline px-6 py-2">Write a Review</button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Related Products */}
          <div className="mt-16 md:mt-24">
            <ProductGrid 
              title="You Might Also Like" 
              products={relatedProducts} 
              isLoading={false}
            />
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
} 