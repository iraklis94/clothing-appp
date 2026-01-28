import Link from 'next/link';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function NotFound() {
  return (
    <>
      <Navbar />
      
      <main className="flex flex-col items-center justify-center min-h-[60vh] py-16 px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-md"
        >
          <h1 className="text-9xl font-bold text-secondary mb-2">404</h1>
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Page Not Found</h2>
          <p className="text-lg text-gray-600 mb-8">
            The page you're looking for doesn't exist or has been moved.
          </p>
          
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link 
              href="/" 
              className="inline-block btn-primary px-6 py-3"
            >
              Back to Homepage
            </Link>
          </motion.div>
        </motion.div>
      </main>
      
      <Footer />
    </>
  );
} 