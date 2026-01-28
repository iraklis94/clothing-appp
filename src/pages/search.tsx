import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import { FiSearch, FiFilter } from 'react-icons/fi';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProductGrid from '../components/ProductGrid';

// Mock products data (in a real app, this would come from an API)
const allProducts = [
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
    isNew: false,
    isSale: true,
  },
  // Add more products as needed
];

export default function SearchPage() {
  const router = useRouter();
  const { q } = router.query;
  const [products, setProducts] = useState(allProducts);
  const [isLoading, setIsLoading] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 200]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [sortOption, setSortOption] = useState<'featured' | 'price-low-high' | 'price-high-low' | 'newest'>('featured');

  // Filter products based on search query and filters
  useEffect(() => {
    if (!q) return;

    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      let filteredProducts = allProducts.filter(product =>
        product.name.toLowerCase().includes((q as string).toLowerCase()) ||
        product.category.toLowerCase().includes((q as string).toLowerCase())
      );

      // Apply category filter
      if (selectedCategories.length > 0) {
        filteredProducts = filteredProducts.filter(product =>
          selectedCategories.includes(product.category)
        );
      }

      // Apply price range filter
      filteredProducts = filteredProducts.filter(product =>
        product.price >= priceRange[0] && product.price <= priceRange[1]
      );

      // Apply sorting
      switch (sortOption) {
        case 'price-low-high':
          filteredProducts.sort((a, b) => a.price - b.price);
          break;
        case 'price-high-low':
          filteredProducts.sort((a, b) => b.price - a.price);
          break;
        case 'newest':
          filteredProducts.sort((a, b) => (a.isNew === b.isNew) ? 0 : a.isNew ? -1 : 1);
          break;
        case 'featured':
        default:
          // Already sorted by featured in mock data
          break;
      }

      setProducts(filteredProducts);
      setIsLoading(false);
    }, 800);
  }, [q, selectedCategories, priceRange, sortOption]);

  const toggleCategory = (category: string) => {
    if (selectedCategories.includes(category)) {
      setSelectedCategories(selectedCategories.filter(c => c !== category));
    } else {
      setSelectedCategories([...selectedCategories, category]);
    }
  };

  const clearFilters = () => {
    setSelectedCategories([]);
    setPriceRange([0, 200]);
    setSortOption('featured');
  };

  return (
    <>
      <Head>
        <title>Search Results | Clothify</title>
        <meta name="description" content={`Search results for ${q}`} />
      </Head>

      <Navbar />

      <main className="pt-28 pb-16 md:pt-32 md:pb-20">
        <div className="container-custom">
          {/* Search Header */}
          <div className="mb-8">
            <h1 className="text-2xl md:text-3xl font-display mb-4">
              Search Results for "{q}"
            </h1>
            <p className="text-text-secondary">
              Found {products.length} products
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Mobile Filter Toggle */}
            <div className="lg:hidden">
              <button
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                className="w-full flex items-center justify-center gap-2 py-3 border border-border rounded-lg"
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
                    onClick={clearFilters}
                    className="text-text-secondary hover:text-primary text-sm font-medium"
                  >
                    Clear All
                  </button>
                </div>

                {/* Categories */}
                <div className="mb-6 pb-6 border-b border-border">
                  <h3 className="font-medium mb-3">Categories</h3>
                  <div className="space-y-2">
                    {Array.from(new Set(allProducts.map(p => p.category))).map((category) => (
                      <label key={category} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary"
                          checked={selectedCategories.includes(category)}
                          onChange={() => toggleCategory(category)}
                        />
                        <span className="text-text-secondary">{category}</span>
                      </label>
                    ))}
                  </div>
                </div>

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

                {/* Sort Options */}
                <div>
                  <h3 className="font-medium mb-3">Sort By</h3>
                  <select
                    value={sortOption}
                    onChange={(e) => setSortOption(e.target.value as typeof sortOption)}
                    className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="featured">Featured</option>
                    <option value="price-low-high">Price: Low to High</option>
                    <option value="price-high-low">Price: High to Low</option>
                    <option value="newest">Newest First</option>
                  </select>
                </div>
              </div>
            </aside>

            {/* Products Grid */}
            <div className="flex-1">
              <ProductGrid
                products={products}
                isLoading={isLoading}
                title="Search Results"
              />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
} 