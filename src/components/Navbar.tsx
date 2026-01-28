'use client'

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { FiShoppingBag, FiUser, FiHeart, FiMenu, FiX, FiSearch } from 'react-icons/fi';
import { useRouter } from 'next/router';
import { useCart } from '../contexts/CartContext';
import SearchBar from './SearchBar';

const Navbar = () => {
  const router = useRouter();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);
  const { state } = useCart();
  const itemCount = state.items.reduce((total, item) => total + item.quantity, 0);

  // Track scroll position for navbar styling
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Implement search functionality
    console.log('Searching for:', searchQuery);
  };

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'Men', href: '/category/men' },
    { name: 'Women', href: '/category/women' },
    { name: 'New Arrivals', href: '/new-arrivals' },
    { name: 'Sale', href: '/sale' },
  ];

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="container-custom">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="text-2xl font-display font-medium text-primary">
            Clothify
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`nav-link text-text-primary hover:text-secondary transition-colors ${
                  router.pathname === item.href
                    ? 'text-primary'
                    : ''
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Right side icons */}
          <div className="flex items-center space-x-6">
            {/* Search Icon */}
            <div className="hidden md:block w-64">
              <SearchBar />
            </div>
            
            {/* Hidden on mobile */}
            <div className="hidden md:flex items-center space-x-6">
              <Link 
                href="/wishlist" 
                className="text-text-primary hover:text-secondary transition-colors"
                aria-label="Wishlist"
              >
                <FiHeart size={20} />
              </Link>
              <Link 
                href="/account" 
                className="text-text-primary hover:text-secondary transition-colors"
                aria-label="Account"
              >
                <FiUser size={20} />
              </Link>
            </div>
            
            {/* Cart - visible on all devices */}
            <Link 
              href="/cart" 
              className="text-text-primary hover:text-secondary transition-colors relative"
              aria-label="Cart"
            >
              <FiShoppingBag size={20} />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-accent text-white text-2xs w-4 h-4 flex items-center justify-center rounded-full">
                  {itemCount}
                </span>
              )}
            </Link>
            
            {/* Mobile menu button */}
            <button
              onClick={toggleMenu}
              className="md:hidden text-text-primary hover:text-secondary transition-colors"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            >
              {isMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="fixed inset-y-0 right-0 w-full max-w-xs bg-white shadow-xl z-50 md:hidden"
          >
            <div className="flex flex-col h-full overflow-y-auto">
              <div className="flex justify-end p-5">
                <button onClick={toggleMenu} className="text-text-primary hover:text-secondary">
                  <FiX size={24} />
                </button>
              </div>
              
              {/* Search */}
              <div className="px-5 pb-5">
                <form onSubmit={handleSearch} className="relative">
                  <input
                    type="text"
                    placeholder="Search..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="input"
                  />
                  <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-secondary">
                    <FiSearch size={18} />
                  </button>
                </form>
              </div>
              
              {/* Navigation Links */}
              <nav className="px-5 py-5 space-y-4 border-t border-border">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`block font-medium text-text-primary hover:text-secondary py-2 ${
                      router.pathname === item.href
                        ? 'text-primary'
                        : ''
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}
              </nav>
              
              {/* Account Links */}
              <div className="mt-auto px-5 py-5 border-t border-border">
                <div className="space-y-4">
                  <Link 
                    href="/account" 
                    className="flex items-center space-x-2 text-text-primary hover:text-secondary"
                    onClick={toggleMenu}
                  >
                    <FiUser size={18} />
                    <span>My Account</span>
                  </Link>
                  <Link 
                    href="/wishlist" 
                    className="flex items-center space-x-2 text-text-primary hover:text-secondary"
                    onClick={toggleMenu}
                  >
                    <FiHeart size={18} />
                    <span>Wishlist</span>
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar; 