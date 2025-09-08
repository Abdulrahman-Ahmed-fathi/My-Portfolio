import { motion } from 'framer-motion';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import ServiceFilters from './services/ServiceFilters';
import ServiceCategory from './services/ServiceCategory';
import ComboPackages from './services/ComboPackages';
import ServiceInquiryDialog from './services/ServiceInquiryDialog';
import { 
  Code2, 
  Smartphone, 
  Bug, 
  Globe, 
  Settings, 
  TrendingUp, 
  Wrench,
  Zap,
  Cog,
  TestTube,
  FileText,
  CheckCircle
} from 'lucide-react';
import emailjs from 'emailjs-com';

const Services = () => {
  const [selectedService, setSelectedService] = useState<string>('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [inquiryForm, setInquiryForm] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
    budget: '',
    timeline: ''
  });
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { toast } = useToast();

  const serviceCategories = [
    {
      title: 'Web Development',
      icon: Code2,
      color: 'from-blue-500 to-cyan-500',
      sections: [
        {
          title: 'Basic Services',
          icon: Globe,
          services: [
            'Website creation (portfolio, business, eCommerce)',
            'Landing pages',
            'Admin dashboards',
            'Website redesigns or migrations',
            'Single Page Applications (SPA) using React/Next.js'
          ]
        },
        {
          title: 'Technical Services',
          icon: Settings,
          services: [
            'API integration (Stripe, PayPal, Google Maps)',
            'CMS customization (WordPress, Strapi)',
            'Backend development (Laravel, Node.js, Django)',
            'Database design & optimization (MySQL, MongoDB)',
            'Performance optimization (speed, lazy loading)'
          ]
        },
        {
          title: 'Business-Oriented Services',
          icon: TrendingUp,
          services: [
            'SEO optimization',
            'Analytics and tracking setup (Google Analytics, Facebook Pixel)',
            'A/B testing',
            'Chatbot or live chat integrations'
          ]
        },
        {
          title: 'Maintenance & Support',
          icon: Wrench,
          services: [
            'Bug fixes',
            'Site updates and security patches',
            'Hosting setup and deployment (cPanel, Netlify, Vercel)'
          ]
        }
      ]
    },
    {
      title: 'Mobile App Development',
      icon: Smartphone,
      color: 'from-purple-500 to-pink-500',
      sections: [
        {
          title: 'Full Projects',
          icon: Zap,
          services: [
            'Cross-platform apps using Flutter or React Native',
            'Native Android (Kotlin/Java) or iOS (Swift) apps',
            'MVP (Minimum Viable Product) for startups'
          ]
        },
        {
          title: 'Specific Tasks',
          icon: Cog,
          services: [
            'UI implementation based on Figma/Adobe XD',
            'Firebase integration (Auth, Firestore, Push Notifications)',
            'Location services (maps, GPS)',
            'Payment gateway setup',
            'Offline data sync & local storage'
          ]
        },
        {
          title: 'Testing & Deployment',
          icon: TestTube,
          services: [
            'Bug fixing and app optimization',
            'Publishing apps to App Store and Play Store',
            'App maintenance and version upgrades'
          ]
        }
      ]
    },
    {
      title: 'Software Testing',
      icon: Bug,
      color: 'from-green-500 to-teal-500',
      sections: [
        {
          title: 'Manual Testing',
          icon: CheckCircle,
          services: [
            'Functional testing',
            'Regression testing',
            'Cross-browser & cross-device testing',
            'Test case creation & execution',
            'Bug reporting via tools like Jira, Trello'
          ]
        },
        {
          title: 'Automation Testing',
          icon: Settings,
          services: [
            'Selenium WebDriver with Java/Python',
            'API testing with Postman or RestAssured',
            'End-to-end testing (Cypress, Playwright)'
          ]
        },
        {
          title: 'API Testing',
          icon: Globe,
          services: [
            'Manual API validation using Postman',
            'Automation using RestAssured/TestNG'
          ]
        },
        {
          title: 'Documentation',
          icon: FileText,
          services: [
            'Writing test plans, test cases, bug reports',
            'User guides and quality assurance documentation'
          ]
        }
      ]
    }
  ];

  const comboServices = [
    {
      title: '"Web + SEO" Starter Package',
      description: 'Complete web development with SEO optimization',
      features: ['Responsive website', 'SEO setup', 'Analytics integration', '3 months support']
    },
    {
      title: '"Mobile App + Backend API" Development',
      description: 'Full-stack mobile application development',
      features: ['Cross-platform app', 'Custom API', 'Database design', 'App store deployment']
    },
    {
      title: '"Web App + Full QA Testing + Deployment"',
      description: 'Complete development lifecycle management',
      features: ['Web application', 'Comprehensive testing', 'Deployment setup', 'Documentation']
    }
  ];

  const handleInquiry = (serviceName: string) => {
    setSelectedService(serviceName);
    setIsDialogOpen(true);
  };

  const handleFormChange = (field: string, value: string) => {
    setInquiryForm(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmitInquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // Send notification to owner
      await emailjs.send(
        'service_Abdo99',
        'template_qgbxuob',
        {
          name: inquiryForm.name,
          email: inquiryForm.email,
          company: inquiryForm.company,
          message: inquiryForm.message,
          budget: inquiryForm.budget,
          timeline: inquiryForm.timeline,
          service: selectedService,
        },
        'YE9rp8Rno1rJAL6Ie'
      );
      // Send auto-reply to client
      await emailjs.send(
        'service_Abdo99',
        'template_oa0kiwi',
        {
          name: inquiryForm.name,
          email: inquiryForm.email,
          company: inquiryForm.company,
          message: inquiryForm.message,
          budget: inquiryForm.budget,
          timeline: inquiryForm.timeline,
          service: selectedService,
        },
        'YE9rp8Rno1rJAL6Ie'
      );
      toast({
        title: 'Inquiry Sent Successfully!',
        description: 'Thank you for your interest. I\'ll get back to you within 24 hours.',
      });
      setInquiryForm({
        name: '',
        email: '',
        company: '',
        message: '',
        budget: '',
        timeline: ''
      });
      setIsDialogOpen(false);
    } catch (error) {
      toast({
        title: 'Error sending inquiry',
        description: 'Please try again or contact me directly via email.',
        variant: 'destructive',
      });
    }
  };

  const filteredCategories = serviceCategories.filter(category => 
    categoryFilter === 'all' || category.title === categoryFilter
  );

  return (
    <section id="services" className="section-padding">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">
            Professional <span className="gradient-text">Services</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
            High-quality freelance services tailored to your business needs. 
            From web development to mobile apps and software testing.
          </p>
        </motion.div>

        <ServiceFilters
          categories={serviceCategories}
          selectedCategory={categoryFilter}
          onCategoryChange={setCategoryFilter}
        />

        {/* Main Service Categories */}
        <div className="space-y-16">
          {filteredCategories.map((category, categoryIndex) => (
            <ServiceCategory
              key={category.title}
              category={category}
              categoryIndex={categoryIndex}
              onInquiry={handleInquiry}
            />
                    ))}
                  </div>
                  
        <ComboPackages
          comboServices={comboServices}
          onInquiry={handleInquiry}
        />

        <ServiceInquiryDialog
          isOpen={isDialogOpen}
          onOpenChange={setIsDialogOpen}
          selectedService={selectedService}
          inquiryForm={inquiryForm}
          onFormChange={handleFormChange}
          onSubmit={handleSubmitInquiry}
        />
      </div>
    </section>
  );
};

export default Services; 