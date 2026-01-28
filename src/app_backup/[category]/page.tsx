import { notFound } from 'next/navigation';
import { motion } from 'framer-motion';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import ProductGrid from '../../components/ProductGrid';

// Mock product data
const allProducts = [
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
  },
  {
    id: '9',
    name: 'Striped Blouse',
    price: 45.99,
    image: 'https://images.unsplash.com/photo-1508853363419-a9263d2959af?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    category: 'Women',
  },
  {
    id: '10',
    name: 'Denim Shorts',
    price: 39.99,
    image: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    category: 'Women',
  },
  {
    id: '11',
    name: 'Leather Belt',
    price: 29.99,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    category: 'Accessories',
  },
  {
    id: '12',
    name: 'Button-Up Shirt',
    price: 54.99,
    originalPrice: 64.99,
    image: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    category: 'Men',
    isSale: true,
  }
];

// Available categories
const categories = ['Men', 'Women', 'Accessories', 'Sale', 'New-Arrivals'];

// Generate static parameters for all categories
export function generateStaticParams() {
  return categories.map(category => ({
    category: category.toLowerCase(),
  }));
}

// @ts-ignore - Next.js 15 TypeScript compatibility
export default function CategoryPage({
  params,
}: {
  params: { category: string };
}) {
  const categoryParam = params.category;
  const category = categoryParam.charAt(0).toUpperCase() + categoryParam.slice(1);
  
  // Check if category exists
  if (!categories.map(c => c.toLowerCase()).includes(categoryParam.toLowerCase())) {
    notFound();
  }
  
  // Filter products by category or special collections
  let products = [];
  let title = category.replace('-', ' '); // Format display title
  
  if (categoryParam.toLowerCase() === 'sale') {
    products = allProducts.filter(product => product.isSale);
  } else if (categoryParam.toLowerCase() === 'new-arrivals') {
    products = allProducts.filter(product => product.isNew);
  } else {
    products = allProducts.filter(product => product.category.toLowerCase() === categoryParam.toLowerCase());
  }

  return (
    <>
      <Navbar />
      
      <main className="py-16">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h1 className="text-3xl md:text-4xl font-bold text-primary mb-4">{title}</h1>
            <p className="text-gray-600 max-w-2xl mx-auto">
              {categoryParam.toLowerCase() === 'men' && 'Discover our collection of stylish and comfortable men\'s clothing.'}
              {categoryParam.toLowerCase() === 'women' && 'Explore our range of elegant and fashionable women\'s clothing.'}
              {categoryParam.toLowerCase() === 'accessories' && 'Complete your look with our selection of premium accessories.'}
              {categoryParam.toLowerCase() === 'sale' && 'Get amazing deals on our sale items. Limited time offer.'}
              {categoryParam.toLowerCase() === 'new-arrivals' && 'Be the first to shop our latest arrivals and stay ahead of the trends.'}
            </p>
          </motion.div>
          
          {/* Filter and Sort (can be expanded in a real app) */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <span className="text-gray-500">Showing {products.length} items</span>
            </div>
            <div className="flex items-center space-x-4">
              <label htmlFor="sort" className="text-gray-700">Sort by:</label>
              <select
                id="sort"
                className="border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent"
              >
                <option>Featured</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Newest First</option>
              </select>
            </div>
          </div>
          
          {/* Products */}
          <ProductGrid products={products} category={category} />
        </div>
      </main>
      
      <Footer />
    </>
  );
} 