import '../styles/globals.css';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Clothify - Stylish Clothing for Everyone',
  description: 'Shop the latest fashion trends with Clothify. Find high-quality clothing for all occasions.',
  viewport: 'width=device-width, initial-scale=1',
  keywords: 'clothing, fashion, apparel, shop, e-commerce',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body>
        {children}
      </body>
    </html>
  );
} 