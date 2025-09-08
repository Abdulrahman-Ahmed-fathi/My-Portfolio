import { motion } from 'framer-motion';

type ComboPackage = {
  title: string;
  description: string;
  features: string[];
};

type ComboPackagesProps = {
  comboServices: ComboPackage[];
  onInquiry: (serviceName: string) => void;
};

const ComboPackages = ({ comboServices, onInquiry }: ComboPackagesProps) => (
  <div className="mt-16 sm:mt-20">
    <h3 className="text-xl sm:text-2xl font-bold mb-6 gradient-text text-center">Combo Packages</h3>
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
      {comboServices.map((pkg, i) => (
        <motion.div
          key={pkg.title}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: i * 0.1 }}
          className="glass-card hover-glow p-5 sm:p-6 rounded-2xl shadow-lg flex flex-col mb-4 sm:mb-0"
        >
          <h4 className="text-base sm:text-lg font-bold mb-2">{pkg.title}</h4>
          <p className="text-muted-foreground mb-3 text-sm sm:text-base">{pkg.description}</p>
          <ul className="mb-4 space-y-1 text-xs sm:text-sm">
            {pkg.features.map(f => <li key={f} className="pl-3 list-disc">{f}</li>)}
          </ul>
          <button
            onClick={() => onInquiry(pkg.title)}
            className="mt-auto w-full bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-white font-semibold py-2 rounded-lg transition-colors min-h-[44px] text-xs sm:text-sm"
          >
            Inquire
          </button>
        </motion.div>
      ))}
    </div>
  </div>
);

export default ComboPackages; 