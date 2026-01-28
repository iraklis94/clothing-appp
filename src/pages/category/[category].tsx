import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import { motion } from 'framer-motion';
import { FiFilter, FiX, FiChevronDown } from 'react-icons/fi';

import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import ProductGrid from '../../components/ProductGrid';
import { GetStaticPaths, GetStaticProps } from 'next';

// Define types for our data structures
type CategoryData = {
  title: string;
  description: string;
  subcategories: string[];
  image: string;
};

type Categories = {
  [key: string]: CategoryData;
};

type Product = {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  subcategory: string;
  mainCategory: string;
  isNew: boolean;
  isSale: boolean;
  colors: string[];
  sizes: string[];
  rating: number;
};

// Mock category data
const categories: Categories = {
  men: {
    title: 'Men\'s Collection',
    description: 'Discover our premium collection of men\'s clothing designed for comfort and style.',
    subcategories: ['Shirts', 'Pants', 'Jackets', 'T-Shirts', 'Sweaters', 'Hoodies'],
    image: '/images/categories/men-banner.jpg'
  },
  women: {
    title: 'Women\'s Collection',
    description: 'Explore our curated selection of women\'s apparel for every occasion.',
    subcategories: ['Dresses', 'Tops', 'Pants', 'Skirts', 'Jackets', 'Sweaters'],
    image: '/images/categories/women-banner.jpg'
  },
  accessories: {
    title: 'Accessories',
    description: 'Complete your look with our handpicked selection of premium accessories.',
    subcategories: ['Bags', 'Wallets', 'Belts', 'Hats', 'Jewelry', 'Watches'],
    image: '/images/categories/accessories-banner.jpg'
  },
  sale: {
    title: 'Sale Items',
    description: 'Limited time discounts on our premium collection. Shop now before they\'re gone.',
    subcategories: [],
    image: '/images/categories/sale-banner.jpg'
  },
  'new-arrivals': {
    title: 'New Arrivals',
    description: 'Be the first to discover our latest additions to the collection.',
    subcategories: [],
    image: '/images/categories/new-arrivals-banner.jpg'
  }
};

// Sample products data
const allProducts: Product[] = [
  {
    id: '1',
    name: 'Slim Fit Cotton Shirt',
    price: 49.99,
    image: '/images/products/shirt-1.jpg',
    category: 'Shirts',
    subcategory: 'Shirts',
    mainCategory: 'men',
    isNew: true,
    isSale: false,
    colors: ['White', 'Black', 'Navy'],
    sizes: ['S', 'M', 'L', 'XL'],
    rating: 4.5,
  },
  {
    id: '2',
    name: 'Relaxed Linen Pants',
    price: 69.99,
    originalPrice: 89.99,
    image: '/images/products/pants-1.jpg',
    category: 'Pants',
    subcategory: 'Pants',
    mainCategory: 'men',
    isNew: false,
    isSale: true,
    colors: ['Beige', 'Olive', 'Black'],
    sizes: ['30', '32', '34', '36'],
    rating: 4.8,
  },
  {
    id: '3',
    name: 'Premium Wool Sweater',
    price: 79.99,
    image: '/images/products/sweater-1.jpg',
    category: 'Sweaters',
    subcategory: 'Sweaters',
    mainCategory: 'men',
    isNew: true,
    isSale: false,
    colors: ['Gray', 'Burgundy', 'Navy'],
    sizes: ['S', 'M', 'L', 'XL'],
    rating: 4.3,
  },
  {
    id: '4',
    name: 'Classic Denim Jacket',
    price: 89.99,
    image: '/images/products/jacket-1.jpg',
    category: 'Jackets',
    subcategory: 'Jackets',
    mainCategory: 'men',
    isNew: false,
    isSale: false,
    colors: ['Blue', 'Black', 'Washed'],
    sizes: ['S', 'M', 'L', 'XL'],
    rating: 4.6,
  },
  {
    id: '5',
    name: 'Floral Print Dress',
    price: 79.99,
    image: '/images/products/dress-1.jpg',
    category: 'Dresses',
    subcategory: 'Dresses',
    mainCategory: 'women',
    isNew: true,
    isSale: false,
    colors: ['Floral', 'Black', 'Blue'],
    sizes: ['XS', 'S', 'M', 'L'],
    rating: 4.7,
  },
  {
    id: '6',
    name: 'High-Waisted Tailored Pants',
    price: 69.99,
    image: '/images/products/women-pants-1.jpg',
    category: 'Pants',
    subcategory: 'Pants',
    mainCategory: 'women',
    isNew: false,
    isSale: false,
    colors: ['Black', 'Cream', 'Navy'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    rating: 4.5,
  },
  {
    id: '7',
    name: 'Silk Blend Blouse',
    price: 59.99,
    originalPrice: 79.99,
    image: '/images/products/top-1.jpg',
    category: 'Tops',
    subcategory: 'Tops',
    mainCategory: 'women',
    isNew: false,
    isSale: true,
    colors: ['White', 'Blush', 'Mint'],
    sizes: ['XS', 'S', 'M', 'L'],
    rating: 4.8,
  },
  {
    id: '8',
    name: 'Pleated Midi Skirt',
    price: 59.99,
    image: '/images/products/skirt-1.jpg',
    category: 'Skirts',
    subcategory: 'Skirts',
    mainCategory: 'women',
    isNew: true,
    isSale: false,
    colors: ['Black', 'Navy', 'Burgundy'],
    sizes: ['XS', 'S', 'M', 'L'],
    rating: 4.4,
  },
  {
    id: '9',
    name: 'Leather Crossbody Bag',
    price: 129.99,
    image: '/images/products/bag-1.jpg',
    category: 'Bags',
    subcategory: 'Bags',
    mainCategory: 'accessories',
    isNew: true,
    isSale: false,
    colors: ['Black', 'Brown', 'Tan'],
    sizes: ['One Size'],
    rating: 4.9,
  },
  {
    id: '10',
    name: 'Minimalist Watch',
    price: 149.99,
    originalPrice: 199.99,
    image: '/images/products/watch-1.jpg',
    category: 'Watches',
    subcategory: 'Watches',
    mainCategory: 'accessories',
    isNew: false,
    isSale: true,
    colors: ['Silver', 'Gold', 'Rose Gold'],
    sizes: ['One Size'],
    rating: 4.7,
  },
  {
    id: '11',
    name: 'Woven Straw Hat',
    price: 39.99,
    image: '/images/products/hat-1.jpg',
    category: 'Hats',
    subcategory: 'Hats',
    mainCategory: 'accessories',
    isNew: false,
    isSale: false,
    colors: ['Natural', 'Black'],
    sizes: ['S/M', 'L/XL'],
    rating: 4.3,
  },
  {
    id: '12',
    name: 'Leather Belt',
    price: 49.99,
    image: '/images/products/belt-1.jpg',
    category: 'Belts',
    subcategory: 'Belts',
    mainCategory: 'accessories',
    isNew: true,
    isSale: false,
    colors: ['Brown', 'Black'],
    sizes: ['85cm', '90cm', '95cm', '100cm'],
    rating: 4.6,
  }
];

export const getStaticPaths: GetStaticPaths = async () => {
  const paths = Object.keys(categories).map(category => ({
    params: { category: category.toLowerCase() },
  }));

  return {
    paths,
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps = async (context) => {
  const category = context.params?.category as string;
  
  // Check if category exists
  if (!Object.keys(categories).includes(category.toLowerCase())) {
    return {
      notFound: true,
    };
  }
  
  // Filter products by category or special collections
  let products = [];
  
  if (category.toLowerCase() === 'sale') {
    products = allProducts.filter(product => product.isSale);
  } else if (category.toLowerCase() === 'new-arrivals') {
    products = allProducts.filter(product => product.isNew);
  } else {
    products = allProducts.filter(product => product.mainCategory === category.toLowerCase());
  }

  return {
    props: {
      products,
      category,
    },
  };
};

interface CategoryPageProps {
  products: typeof allProducts;
  category: string;
}

export default function CategoryPage({ products: initialProducts, category }: CategoryPageProps) {
  const router = useRouter();
  const { category: queryCategory } = router.query;
  
  const [isLoading, setIsLoading] = useState(true);
  const [filteredProducts, setFilteredProducts] = useState(initialProducts);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 200]);
  const [selectedSubcategories, setSelectedSubcategories] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [sortOption, setSortOption] = useState<'featured' | 'price-low-high' | 'price-high-low' | 'newest'>('featured');
  
  const categoryData = queryCategory ? categories[queryCategory as keyof Categories] : null;
  
  // Available sizes across all products
  const availableSizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '28', '30', '32', '34', '36', '38', 'One Size'] as const;
  
  // Available colors across all products
  const availableColors = ['Black', 'White', 'Gray', 'Navy', 'Blue', 'Red', 'Green', 'Brown', 'Beige', 'Pink', 'Purple', 'Orange', 'Yellow', 'Burgundy', 'Olive'] as const;
  
  // Filter products based on selected criteria
  useEffect(() => {
    if (!queryCategory) return;

    setIsLoading(true);
    
    // Simulate loading
    const timer = setTimeout(() => {
      let products = initialProducts;
      
      // Filter by category
      if (queryCategory === 'sale') {
        products = products.filter(product => product.isSale);
      } else if (queryCategory === 'new-arrivals') {
        products = products.filter(product => product.isNew);
      } else {
        products = products.filter(product => product.mainCategory === queryCategory);
      }
      
      // Filter by subcategories
      if (selectedSubcategories.length > 0) {
        products = products.filter(product => 
          selectedSubcategories.includes(product.subcategory)
        );
      }
      
      // Filter by price range
      products = products.filter(product => 
        product.price >= priceRange[0] && product.price <= priceRange[1]
      );
      
      // Filter by sizes
      if (selectedSizes.length > 0) {
        products = products.filter(product => 
          product.sizes.some(size => selectedSizes.includes(size))
        );
      }
      
      // Filter by colors
      if (selectedColors.length > 0) {
        products = products.filter(product => 
          product.colors.some(color => selectedColors.includes(color))
        );
      }
      
      // Sort products
      switch (sortOption) {
        case 'price-low-high':
          products.sort((a, b) => a.price - b.price);
          break;
        case 'price-high-low':
          products.sort((a, b) => b.price - a.price);
          break;
        case 'newest':
          products.sort((a, b) => (a.isNew === b.isNew) ? 0 : a.isNew ? -1 : 1);
          break;
        case 'featured':
        default:
          // Already sorted by featured in mock data
          break;
      }
      
      setFilteredProducts(products);
      setIsLoading(false);
    }, 800);
    
    return () => clearTimeout(timer);
  }, [
    queryCategory, 
    selectedSubcategories, 
    priceRange, 
    selectedSizes, 
    selectedColors, 
    sortOption,
    initialProducts
  ]);
  
  // Toggle subcategory selection
  const toggleSubcategory = (subcategory: string): void => {
    if (selectedSubcategories.includes(subcategory)) {
      setSelectedSubcategories(selectedSubcategories.filter(item => item !== subcategory));
    } else {
      setSelectedSubcategories([...selectedSubcategories, subcategory]);
    }
  };
  
  // Toggle size selection
  const toggleSize = (size: string): void => {
    if (selectedSizes.includes(size)) {
      setSelectedSizes(selectedSizes.filter(item => item !== size));
    } else {
      setSelectedSizes([...selectedSizes, size]);
    }
  };
  
  // Toggle color selection
  const toggleColor = (color: string): void => {
    if (selectedColors.includes(color)) {
      setSelectedColors(selectedColors.filter(item => item !== color));
    } else {
      setSelectedColors([...selectedColors, color]);
    }
  };
  
  // Clear all filters
  const clearFilters = (): void => {
    setSelectedSubcategories([]);
    setPriceRange([0, 200]);
    setSelectedSizes([]);
    setSelectedColors([]);
  };
  
  if (!queryCategory || !categoryData) {
    return (
      <>
        <Navbar />
        <main className="pt-28 pb-16 md:pt-32 md:pb-20 min-h-[70vh] flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-3xl font-display mb-4">Category Not Found</h1>
            <p className="text-text-secondary mb-6">The category you're looking for doesn't exist.</p>
            <a href="/" className="btn-primary">Return to Home</a>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Head>
        <title>{categoryData.title} | Clothify</title>
        <meta name="description" content={categoryData.description} />
      </Head>

      <Navbar />

      <main className="pt-28 pb-16 md:pt-32 md:pb-20">
        {/* Category Banner */}
        <div className="relative h-[200px] md:h-[300px] mb-12 overflow-hidden">
          <div className="absolute inset-0 bg-black/50 z-10" />
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${categoryData.image})` }}
          />
          <div className="container-custom h-full flex flex-col justify-center items-center relative z-20 text-center text-white">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-3xl md:text-4xl lg:text-5xl font-display mb-4"
            >
              {categoryData.title}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="max-w-xl text-white/90"
            >
              {categoryData.description}
            </motion.p>
          </div>
        </div>

        <div className="container-custom">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Mobile Filter Toggle */}
            <div className="lg:hidden mb-4">
              <button 
                className="w-full flex items-center justify-center gap-2 py-3 border border-border rounded-lg"
                onClick={() => setIsFilterOpen(!isFilterOpen)}
              >
                <FiFilter className="w-4 h-4" />
                <span>{isFilterOpen ? 'Hide Filters' : 'Show Filters'}</span>
              </button>
            </div>
            
            {/* Filters Sidebar */}
            <aside className={`lg:w-1/4 xl:w-1/5 ${isFilterOpen ? 'block' : 'hidden lg:block'}`}>
              <div className="bg-surface p-6 rounded-xl sticky top-32">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="font-medium text-lg">Filters</h2>
                  <button 
                    className="text-text-secondary hover:text-primary text-sm font-medium"
                    onClick={clearFilters}
                  >
                    Clear All
                  </button>
                </div>
                
                {/* Subcategories */}
                {categoryData.subcategories && categoryData.subcategories.length > 0 && (
                  <div className="mb-6 pb-6 border-b border-border">
                    <h3 className="font-medium mb-3">Categories</h3>
                    <div className="space-y-2">
                      {categoryData.subcategories.map((subcategory) => (
                        <label key={subcategory} className="flex items-center gap-2 cursor-pointer">
                          <input 
                            type="checkbox" 
                            className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary"
                            checked={selectedSubcategories.includes(subcategory)}
                            onChange={() => toggleSubcategory(subcategory)}
                          />
                          <span className="text-text-secondary">{subcategory}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                )}
                
                {/* Price Range */}
                <div className="mb-6 pb-6 border-b border-border">
                  <h3 className="font-medium mb-3">Price Range</h3>
                  <div className="px-2">
                    <div className="flex justify-between mb-2 text-sm text-text-secondary">
                      <span>${priceRange[0]}</span>
                      <span>${priceRange[1]}</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="200"
                      step="10"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                    />
                  </div>
                </div>
                
                {/* Sizes */}
                <div className="mb-6 pb-6 border-b border-border">
                  <h3 className="font-medium mb-3">Sizes</h3>
                  <div className="flex flex-wrap gap-2">
                    {availableSizes.map((size) => (
                      <button
                        key={size}
                        className={`px-3 py-1.5 text-sm border rounded-md ${
                          selectedSizes.includes(size) 
                            ? 'bg-primary text-white border-primary'
                            : 'border-border text-text-secondary hover:border-text-secondary'
                        }`}
                        onClick={() => toggleSize(size)}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
                
                {/* Colors */}
                <div>
                  <h3 className="font-medium mb-3">Colors</h3>
                  <div className="flex flex-wrap gap-2">
                    {availableColors.slice(0, 12).map((color) => (
                      <button
                        key={color}
                        className={`px-3 py-1.5 text-sm border rounded-md ${
                          selectedColors.includes(color) 
                            ? 'bg-primary text-white border-primary'
                            : 'border-border text-text-secondary hover:border-text-secondary'
                        }`}
                        onClick={() => toggleColor(color)}
                      >
                        {color}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </aside>
            
            {/* Products */}
            <div className="flex-1">
              {/* Sort Options */}
              <div className="flex justify-between items-center mb-8 pb-4 border-b border-border">
                <span className="text-text-secondary">
                  Showing <span className="font-medium text-text-primary">{filteredProducts.length}</span> products
                </span>
                
                <div className="flex items-center">
                  <label htmlFor="sort" className="text-text-secondary text-sm mr-2">Sort by:</label>
                  <select
                    id="sort"
                    className="text-sm px-3 py-2 border border-border rounded-lg bg-white focus:outline-none focus:ring-1 focus:ring-secondary"
                    value={sortOption}
                    onChange={(e) => setSortOption(e.target.value as 'featured' | 'price-low-high' | 'price-high-low' | 'newest')}
                  >
                    <option value="featured">Featured</option>
                    <option value="price-low-high">Price: Low to High</option>
                    <option value="price-high-low">Price: High to Low</option>
                    <option value="newest">Newest First</option>
                  </select>
                </div>
              </div>
              
              {/* Product Grid */}
              <ProductGrid
                products={filteredProducts}
                isLoading={isLoading}
                category={categoryData.title}
              />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
} 