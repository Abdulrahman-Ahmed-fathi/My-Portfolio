import { motion } from 'framer-motion';

type ServiceInquiryDialogProps = {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  selectedService: string;
  inquiryForm: Record<string, string>;
  onFormChange: (field: string, value: string) => void;
  onSubmit: (e: React.FormEvent) => void;
};

const ServiceInquiryDialog = ({ isOpen, onOpenChange, selectedService, inquiryForm, onFormChange, onSubmit }: ServiceInquiryDialogProps) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-2 sm:px-0">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        className="bg-background rounded-2xl shadow-2xl p-4 sm:p-8 w-full max-w-md mx-2 sm:mx-4"
      >
        <h3 className="text-xl sm:text-2xl font-bold mb-2 text-center">Service Inquiry</h3>
        <p className="text-center text-muted-foreground mb-4 sm:mb-6 text-sm sm:text-base">
          Please fill out the form below and I'll get back to you within 24 hours.
        </p>
        <div className="text-center text-primary font-semibold mb-4 text-base">
          You selected: <span className="font-bold">{selectedService}</span>
        </div>
        <form onSubmit={onSubmit} className="space-y-3 sm:space-y-4">
          <input
            type="text"
            name="name"
            required
            placeholder="Your Name"
            value={inquiryForm.name}
            onChange={e => onFormChange('name', e.target.value)}
            className="w-full px-4 py-2 rounded-lg border border-border bg-muted/50 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 text-sm sm:text-base"
          />
          <input
            type="email"
            name="email"
            required
            placeholder="Your Email"
            value={inquiryForm.email}
            onChange={e => onFormChange('email', e.target.value)}
            className="w-full px-4 py-2 rounded-lg border border-border bg-muted/50 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 text-sm sm:text-base"
          />
          <input
            type="text"
            name="company"
            placeholder="Company (optional)"
            value={inquiryForm.company}
            onChange={e => onFormChange('company', e.target.value)}
            className="w-full px-4 py-2 rounded-lg border border-border bg-muted/50 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 text-sm sm:text-base"
          />
          <input
            type="text"
            name="budget"
            placeholder="Budget (optional)"
            value={inquiryForm.budget}
            onChange={e => onFormChange('budget', e.target.value)}
            className="w-full px-4 py-2 rounded-lg border border-border bg-muted/50 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 text-sm sm:text-base"
          />
          <input
            type="text"
            name="timeline"
            placeholder="Timeline (optional)"
            value={inquiryForm.timeline}
            onChange={e => onFormChange('timeline', e.target.value)}
            className="w-full px-4 py-2 rounded-lg border border-border bg-muted/50 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 text-sm sm:text-base"
          />
          <textarea
            name="message"
            placeholder="Message (optional)"
            value={inquiryForm.message}
            onChange={e => onFormChange('message', e.target.value)}
            className="w-full px-4 py-2 rounded-lg border border-border bg-muted/50 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 text-sm sm:text-base"
            rows={3}
          />
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-white font-semibold py-2 rounded-lg transition-colors min-h-[44px] text-sm sm:text-base"
          >
            Send Inquiry
          </button>
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            className="w-full mt-2 text-muted-foreground hover:text-primary underline text-sm sm:text-base"
          >
            Cancel
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default ServiceInquiryDialog; 