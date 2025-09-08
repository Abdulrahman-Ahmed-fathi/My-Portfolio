import { motion } from 'framer-motion';
import Navigation from '@/components/Navigation';
import Services from '@/components/Services';
import Footer from '@/components/Footer';
import BackToTop from '@/components/BackToTop';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Home } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ServicesPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen">
      
      
      {/* Back to Home Button */}
      <div className="pt-20 pb-8">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center space-x-4"
          >
           
    
            <Button
              variant="outline"
              onClick={() => navigate('/')}
              className="flex items-center space-x-2 border-primary/20 hover:border-primary/40 transition-colors"
            >
              <Home className="w-4 h-4" />
              <span>Go to Homepage</span>
            </Button>
          </motion.div>
        </div>
      </div>
      
      <Services />
      <Footer />
      <BackToTop />
    </div>
  );
};

export default ServicesPage; 