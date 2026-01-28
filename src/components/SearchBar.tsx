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

export default function SearchBar() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  // Close search when route changes
  useEffect(() => {
    setIsOpen(false);
    setQuery('');
    setResults([]);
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

  // Debounced search
  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    setIsLoading(true);
    const timer = setTimeout(() => {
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

      const filteredResults = mockResults.filter(product =>
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.category.toLowerCase().includes(query.toLowerCase())
      );

      setResults(filteredResults);
      setIsLoading(false);
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
      setIsOpen(false);
    }
  };

  return (
    <div ref={searchRef} className="relative">
      <form onSubmit={handleSubmit} className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          placeholder="Search products..."
          className="w-full px-4 py-2 pl-10 pr-10 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
        />
        <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-secondary" />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-gray-100 rounded-full"
          >
            <FiX className="w-4 h-4 text-text-secondary" />
          </button>
        )}
      </form>

      <AnimatePresence>
        {isOpen && (query.trim() || isLoading) && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full left-0 right-0 mt-2 bg-white border border-border rounded-lg shadow-lg z-50"
          >
            {isLoading ? (
              <div className="p-4 text-center text-text-secondary">
                Searching...
              </div>
            ) : results.length > 0 ? (
              <div className="max-h-96 overflow-y-auto">
                {results.map((result) => (
                  <button
                    key={result.id}
                    onClick={() => {
                      router.push(`/product/${result.id}`);
                      setIsOpen(false);
                    }}
                    className="w-full p-4 flex items-center gap-4 hover:bg-gray-50 transition-colors"
                  >
                    <div className="w-16 h-16 relative rounded-lg overflow-hidden bg-gray-100">
                      <img
                        src={result.image}
                        alt={result.name}
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 text-left">
                      <h3 className="font-medium">{result.name}</h3>
                      <p className="text-sm text-text-secondary">{result.category}</p>
                      <p className="text-sm font-medium">${result.price.toFixed(2)}</p>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="p-4 text-center text-text-secondary">
                No results found
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
} 