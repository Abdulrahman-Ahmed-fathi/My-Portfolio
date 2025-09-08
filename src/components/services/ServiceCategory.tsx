import { motion } from 'framer-motion';

type Section = {
  title: string;
  icon: React.ElementType;
  services: string[];
};

type Category = {
  title: string;
  icon: React.ElementType;
  color: string;
  sections: Section[];
};

type ServiceCategoryProps = {
  category: Category;
  categoryIndex: number;
  onInquiry: (serviceName: string) => void;
};

const ServiceCategory = ({ category, categoryIndex, onInquiry }: ServiceCategoryProps) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
    className="glass-card hover-glow p-5 sm:p-8 rounded-2xl shadow-lg mb-8"
  >
    <div className="flex items-center gap-4 mb-6">
      <span className={`inline-flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-r ${category.color}`}>
        {category.icon && <category.icon className="w-7 h-7 text-white" />}
      </span>
      <h3 className="text-xl sm:text-2xl font-bold gradient-text">{category.title}</h3>
    </div>
    <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
      {category.sections.map((section, i) => (
        <motion.div
          key={section.title}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: i * 0.1 }}
          className="bg-muted/40 rounded-xl p-4 sm:p-6 shadow flex flex-col mb-4 sm:mb-0"
        >
          <div className="flex items-center gap-2 mb-3">
            {section.icon && <section.icon className="w-5 h-5 text-primary" />}
            <h4 className="font-semibold text-base sm:text-lg">{section.title}</h4>
          </div>
          <ul className="space-y-3">
            {section.services.map(service => (
              <li key={service} className="flex items-center justify-between gap-2 text-sm sm:text-base text-muted-foreground">
                <span className="pr-2 flex-1">{service}</span>
                <button
                  onClick={() => onInquiry(service)}
                  className="ml-2 px-4 py-2 rounded-lg bg-primary text-white text-xs sm:text-sm font-semibold hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 active:scale-95 transition-colors min-w-[90px] min-h-[40px]"
                >
                  Inquire
                </button>
              </li>
            ))}
          </ul>
        </motion.div>
      ))}
    </div>
  </motion.div>
);

export default ServiceCategory; 