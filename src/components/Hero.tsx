import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ChevronDown } from 'lucide-react';
import heroImage from '../assets/hero-bg.jpg';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Hero = () => {
  const navigate = useNavigate();
  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  // Typewriter effect for the title
  const fullTitle = 'Software Engineer';
  const [imageSrc, setImageSrc] = useState<string>('/profile.jpg');
  const [displayedTitle, setDisplayedTitle] = useState('');

  useEffect(() => {
    let currentIndex = 0;
    const interval = setInterval(() => {
      setDisplayedTitle(fullTitle.slice(0, currentIndex + 1));
      currentIndex++;
      if (currentIndex === fullTitle.length) {
        clearInterval(interval);
      }
    }, 50); // Adjust typing speed here (ms per character)
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 pb-10 sm:pt-20">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-25"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-background/90 via-background/70 to-primary/20" />

      {/* Decorative blobs */}
      <div className="pointer-events-none absolute -top-32 -right-20 h-96 w-96 rounded-full bg-primary/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-accent/20 blur-3xl" />

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center max-w-6xl mx-auto"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          {/* Left: Text */}
          <div className="lg:col-span-7 text-center lg:text-left px-1">
            <motion.h1
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <span className="gradient-text">Abdulrahman Ahmed Fathi</span>
            </motion.h1>

            <motion.p
              className="text-lg sm:text-xl md:text-2xl text-muted-foreground mb-8 font-mono whitespace-pre"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              aria-label={fullTitle}
            >
              {displayedTitle}
              <span className="inline-block w-2 animate-pulse align-middle">|</span>
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <Button
                size="lg"
                className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 hover-glow h-12 sm:h-14 text-base sm:text-lg font-medium w-full sm:w-auto"
                onClick={() => navigate('/services')}
              >
                View Services
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary/50 hover:bg-primary/10 h-12 sm:h-14 text-base sm:text-lg font-medium w-full sm:w-auto"
                onClick={() => scrollToSection('contact')}
              >
                Contact Me
              </Button>
            </motion.div>
          </div>

          {/* Right: Profile Image Card */}
          <motion.div
            className="lg:col-span-5 w-full"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="relative group mx-auto w-full max-w-xs sm:max-w-sm">
              {/* Glow ring */}
              <div className="absolute -inset-1 rounded-[24px] bg-gradient-to-tr from-primary/60 via-accent/40 to-primary/60 blur-xl opacity-60 group-hover:opacity-90 transition-opacity" />
              <div className="relative rounded-[20px] overflow-hidden shadow-2xl border border-border/60 backdrop-blur-xl bg-background/60">
                <img
                  src={imageSrc}
                  alt="Profile photo"
                  className="h-[260px] sm:h-[360px] md:h-[420px] w-full object-cover"
                  onError={() => setImageSrc('/placeholder.svg')}
                  loading="eager"
                />
                {/* Floating label */}
                <div className="absolute bottom-3 right-3 rounded-full bg-background/80 px-3 py-1 text-xs border border-border/60 shadow">
                  Available for work
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          className="flex justify-center lg:justify-start mt-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="cursor-pointer p-2 rounded-lg hover:bg-secondary/50 transition-colors"
            onClick={() => scrollToSection('about')}
            aria-label="Scroll to about section"
          >
            <ChevronDown className="w-8 h-8 text-primary" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;