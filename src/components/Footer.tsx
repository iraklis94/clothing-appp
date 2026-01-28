import Link from 'next/link';
import { FiInstagram, FiFacebook, FiTwitter, FiLinkedin } from 'react-icons/fi';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-muted">
      <div className="container-custom">
        {/* Main Footer Content */}
        <div className="py-16 md:py-20 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
          {/* Logo and description */}
          <div className="md:col-span-5 lg:col-span-4">
            <Link href="/" className="text-2xl font-display font-medium text-primary">
              Clothify
            </Link>
            <p className="mt-5 text-text-secondary max-w-md">
              Experience premium fashion with our curated collection of high-quality clothing and accessories designed for the modern individual.
            </p>
            <div className="mt-6 flex items-center space-x-5">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-secondary hover:text-secondary transition-colors"
                aria-label="Instagram"
              >
                <FiInstagram size={20} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-secondary hover:text-secondary transition-colors"
                aria-label="Facebook"
              >
                <FiFacebook size={20} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-secondary hover:text-secondary transition-colors"
                aria-label="Twitter"
              >
                <FiTwitter size={20} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-secondary hover:text-secondary transition-colors"
                aria-label="LinkedIn"
              >
                <FiLinkedin size={20} />
              </a>
            </div>
          </div>

          {/* Gap */}
          <div className="hidden lg:block lg:col-span-1"></div>

          {/* Links */}
          <div className="md:col-span-2">
            <h3 className="text-base font-medium text-primary mb-4">Shop</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/category/men" className="text-text-secondary hover:text-secondary transition-colors text-sm">
                  Men
                </Link>
              </li>
              <li>
                <Link href="/category/women" className="text-text-secondary hover:text-secondary transition-colors text-sm">
                  Women
                </Link>
              </li>
              <li>
                <Link href="/category/accessories" className="text-text-secondary hover:text-secondary transition-colors text-sm">
                  Accessories
                </Link>
              </li>
              <li>
                <Link href="/category/sale" className="text-text-secondary hover:text-secondary transition-colors text-sm">
                  Sale
                </Link>
              </li>
              <li>
                <Link href="/category/new-arrivals" className="text-text-secondary hover:text-secondary transition-colors text-sm">
                  New Arrivals
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-base font-medium text-primary mb-4">Support</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/help" className="text-text-secondary hover:text-secondary transition-colors text-sm">
                  Help Center
                </Link>
              </li>
              <li>
                <Link href="/shipping" className="text-text-secondary hover:text-secondary transition-colors text-sm">
                  Shipping & Returns
                </Link>
              </li>
              <li>
                <Link href="/size-guide" className="text-text-secondary hover:text-secondary transition-colors text-sm">
                  Size Guide
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-text-secondary hover:text-secondary transition-colors text-sm">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-base font-medium text-primary mb-4">Newsletter</h3>
            <p className="text-text-secondary text-sm mb-4">
              Subscribe to our newsletter to receive updates on new arrivals, special offers, and more.
            </p>
            <form className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="text-sm px-4 py-2.5 rounded-lg border border-border flex-grow bg-white focus:outline-none focus:border-secondary"
              />
              <button type="submit" className="btn-primary py-2.5 px-4 text-sm whitespace-nowrap">
                Subscribe
              </button>
            </form>
          </div>
        </div>
        
        {/* Bottom bar */}
        <div className="py-6 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-text-secondary text-sm">
            &copy; {currentYear} Clothify. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-text-secondary">
            <Link href="/privacy" className="hover:text-secondary transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-secondary transition-colors">
              Terms of Service
            </Link>
            <Link href="/cookies" className="hover:text-secondary transition-colors">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 