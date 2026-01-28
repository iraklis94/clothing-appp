import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/router';
import { FiSearch, FiX } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

interface SearchResult {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
}

export default function Search() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  // Close search on route change
  useEffect(() => {
    setIsOpen(false);
  }, [router.asPath]);

  // Close search when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Handle search
  useEffect(() => {
    const searchProducts = async () => {
      if (query.length < 2) {
        setResults([]);
        return;
      }

      setIsLoading(true);
      
      // Simulate API call
      const mockResults: SearchResult[] = [
        {
          id: '1',
          name: 'Premium Cotton Classic Shirt',
          price: 79.99,
          image: '/images/products/shirt-1.jpg',
          category: 'Shirts',
        },
        {
          id: '2',
          name: 'Slim Fit Oxford Shirt',
          price: 69.99,
          image: '/images/products/shirt-2.jpg',
          category: 'Shirts',
        },
        // Add more mock results as needed
      ];

      // Filter results based on query
      const filteredResults = mockResults.filter(product =>
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.category.toLowerCase().includes(query.toLowerCase())
      );

      setTimeout(() => {
        setResults(filteredResults);
        setIsLoading(false);
      }, 500);
    };

    const debounceTimer = setTimeout(searchProducts, 300);
    return () => clearTimeout(debounceTimer);
  }, [query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query)}`);
      setIsOpen(false);
    }
  };

  return (
    <div ref={searchRef} className="relative">
      <button
        onClick={() => setIsOpen(true)}
        className="p-2 text-text-primary hover:text-primary transition-colors"
      >
        <FiSearch className="w-6 h-6" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/50 z-40"
            />

            {/* Search Panel */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="fixed top-0 left-0 right-0 bg-white shadow-lg z-50"
            >
              <div className="container-custom py-4">
                <form onSubmit={handleSubmit} className="relative">
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search for products..."
                    className="w-full pl-12 pr-12 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    autoFocus
                  />
                  <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-secondary" />
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery('')}
                      className="absolute right-4 top-1/2 -translate-y-1/2 p-1 hover:bg-gray-100 rounded-full transition-colors"
                    >
                      <FiX className="w-5 h-5 text-text-secondary" />
                    </button>
                  )}
                </form>

                {/* Search Results */}
                {(query.length >= 2 && (results.length > 0 || isLoading)) && (
                  <div className="mt-4 max-h-[60vh] overflow-y-auto">
                    {isLoading ? (
                      <div className="py-8 text-center text-text-secondary">
                        Searching...
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {results.map((result) => (
                          <button
                            key={result.id}
                            onClick={() => {
                              router.push(`/product/${result.id}`);
                              setIsOpen(false);
                            }}
                            className="flex items-center gap-4 p-4 hover:bg-surface rounded-lg transition-colors text-left"
                          >
                            <div className="relative w-16 h-16 rounded-lg overflow-hidden">
                              <img
                                src={result.image}
                                alt={result.name}
                                className="object-cover"
                              />
                            </div>
                            <div>
                              <h3 className="font-medium">{result.name}</h3>
                              <p className="text-sm text-text-secondary">{result.category}</p>
                              <p className="text-primary font-medium">${result.price.toFixed(2)}</p>
                            </div>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
} 