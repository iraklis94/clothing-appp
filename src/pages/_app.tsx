import type { AppProps } from 'next/app';
import { CartProvider } from '../contexts/CartContext';
import '../styles/globals.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Cart from '../components/Cart';

export default function App({ Component, pageProps }: AppProps) {
  return (
    <CartProvider>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Component {...pageProps} />
        </main>
        <Footer />
        <Cart />
      </div>
    </CartProvider>
  );
} 