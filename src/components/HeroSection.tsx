import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';

interface HeroSectionProps {
  title: string;
  subtitle: string;
  primaryCta: {
    text: string;
    url: string;
  };
  secondaryCta?: {
    text: string;
    url: string;
  };
  image: string;
}

const HeroSection = ({
  title,
  subtitle,
  primaryCta,
  secondaryCta,
  image
}: HeroSectionProps) => {
  return (
    <section className="pt-32 pb-16 md:pt-40 md:pb-20 lg:pt-44 lg:pb-28">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-xl mx-auto lg:mx-0 text-center lg:text-left"
          >
            <h1 className="font-display mb-6 text-balance">
              {title}
            </h1>
            <p className="text-text-secondary text-lg mb-8 md:mb-10 text-balance">
              {subtitle}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link href={primaryCta.url} className="btn-primary">
                {primaryCta.text}
              </Link>
              
              {secondaryCta && (
                <Link href={secondaryCta.url} className="btn-outline">
                  {secondaryCta.text}
                </Link>
              )}
            </div>
          </motion.div>
          
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-[4/5] md:aspect-[5/6] w-full max-w-lg mx-auto lg:max-w-none rounded-2xl overflow-hidden">
              <Image
                src={image}
                alt="Hero image"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -z-10 -bottom-6 -right-6 w-64 h-64 bg-muted rounded-full"></div>
            <div className="absolute -z-10 -top-6 -left-6 w-32 h-32 bg-secondary/10 rounded-full"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection; 