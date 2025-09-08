import { motion } from 'framer-motion';

type ServiceFiltersProps = {
  categories: { title: string }[];
  selectedCategory: string;
  onCategoryChange: (cat: string) => void;
};

const ServiceFilters = ({ categories, selectedCategory, onCategoryChange }: ServiceFiltersProps) => (
  <div className="flex justify-center gap-3 sm:gap-4 mb-8 sm:mb-10 flex-wrap">
    {categories.map(cat => (
      <motion.button
        key={cat.title}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.96 }}
        onClick={() => onCategoryChange(cat.title)}
        className={`px-5 py-2 sm:px-6 sm:py-3 rounded-full font-semibold text-sm sm:text-base transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 active:scale-95 min-w-[120px] min-h-[44px] ${selectedCategory === cat.title ? 'bg-primary text-white shadow-lg' : 'bg-muted/30 text-muted-foreground hover:bg-primary/10'}`}
      >
        {cat.title}
      </motion.button>
    ))}
  </div>
);

export default ServiceFilters; 