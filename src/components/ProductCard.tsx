import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FiHeart, FiShoppingBag, FiEye } from 'react-icons/fi';

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  isNew?: boolean;
  isSale?: boolean;
}

const ProductCard = ({
  id,
  name,
  price,
  originalPrice,
  image,
  category,
  isNew = false,
  isSale = false,
}: ProductCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price);
  };

  const discount = originalPrice ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="product-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative overflow-hidden rounded-xl bg-surface">
        {/* Product Image with Link */}
        <Link href={`/product/${id}`} className="block aspect-[3/4] relative overflow-hidden">
          <Image
            src={image}
            alt={name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 hover:scale-105"
            priority
          />
          
          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {isNew && (
              <span className="inline-block bg-secondary text-white text-xs font-medium px-2 py-1 rounded">
                NEW
              </span>
            )}
            {isSale && (
              <span className="inline-block bg-accent text-white text-xs font-medium px-2 py-1 rounded">
                {discount}% OFF
              </span>
            )}
          </div>
          
          {/* Overlay Actions */}
          <div 
            className={`absolute inset-0 bg-black/5 flex items-end justify-center p-4 transition-opacity duration-300 ${
              isHovered ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div className="flex gap-2 mb-4">
              <button 
                className="w-10 h-10 rounded-full bg-white/90 hover:bg-white flex items-center justify-center transition-all hover:shadow-md"
                aria-label="Add to wishlist"
              >
                <FiHeart className="text-text-primary" size={18} />
              </button>
              <button 
                className="w-10 h-10 rounded-full bg-white/90 hover:bg-white flex items-center justify-center transition-all hover:shadow-md"
                aria-label="Quick view"
              >
                <FiEye className="text-text-primary" size={18} />
              </button>
              <button 
                className="w-10 h-10 rounded-full bg-secondary hover:bg-secondary/90 flex items-center justify-center transition-all hover:shadow-md"
                aria-label="Add to cart"
              >
                <FiShoppingBag className="text-white" size={18} />
              </button>
            </div>
          </div>
        </Link>
      </div>

      {/* Product Details */}
      <div className="mt-4 px-1">
        <div className="flex justify-between items-start">
          <div>
            <Link href={`/product/${id}`} className="block">
              <h3 className="font-medium text-text-primary hover:text-secondary transition-colors">
                {name}
              </h3>
            </Link>
            <p className="text-sm text-text-muted mt-1">{category}</p>
          </div>
          <div className="flex flex-col items-end">
            <span className="font-medium text-text-primary">{formatPrice(price)}</span>
            {originalPrice && (
              <span className="text-sm text-text-muted line-through">
                {formatPrice(originalPrice)}
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard; 