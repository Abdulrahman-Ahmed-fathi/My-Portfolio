import { motion } from 'framer-motion';
import Footer from '@/components/Footer';
import BackToTop from '@/components/BackToTop';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Home } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useMemo, useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';

type Achievement = {
  title: string;
  subtitle?: string;
  period?: string;
  description?: string;
  badge?: string;
  image?: string;
};

const ACHIEVEMENTS: Achievement[] = [
  { title: 'Honor roll', period: '2022–2023', description: 'Recognized for outstanding academic performance.', image: '/honer.jpeg' },
  { title: 'Ideal Student', period: '2024–2025', description: 'Selected for leadership, service, and character.', image: '/idial.jpeg' },
  { title: 'Second in the batch', period: 'Level Two', description: 'Recognized for ranking 2nd in the batch.', image: '/takrem.jpeg' },
  { title: 'Speaker at IEEE TechShow2', description: 'Delivered a session at IEEE TechShow2 event.', image: '/IEEE.jpg' },
  { title: 'Ideal Student', period: '2024–2025', description: 'Selected for leadership, service, and character.', image: '/ideal2.jpeg' },
  { title: 'Second in the batch', period: 'Level Two', description: 'Recognized for ranking 2nd in the batch (Certificate).', image: '/certificatrank.jpeg' },
  { title: 'Internship Certification', description: 'Completed internship with distinction.', image: '/Internship Certification.jpg' },
  { title: 'PHP Certification', description: 'Certified in PHP fundamentals.', image: '/PHP Certification.jpg' },
];

const AchievementsPage = () => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<Achievement | null>(null);

  const totalAchievements = useMemo(() => ACHIEVEMENTS.length, []);

  const openDialog = (item: Achievement) => {
    setActive(item);
    setOpen(true);
  };
  const closeDialog = () => {
    setOpen(false);
    setActive(null);
  };
  return (
    <div className="min-h-screen">
      {/* Back to Home Button (match Services page style) */}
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

      {/* Page Header */}
      <section className="pb-6">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <h1 className="text-4xl font-bold mb-3">
              <span className="gradient-text">Achievements</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Highlights of academic honors, certifications, and recognitions.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-border/60 bg-secondary/30 px-4 py-1 text-sm text-muted-foreground">
              <span className="h-2 w-2 rounded-full bg-primary/80" />
              <span>{totalAchievements} items</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Achievements Grid */}
      <div className="container mx-auto px-4 pb-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {ACHIEVEMENTS.map((item, index) => (
            <motion.div
              key={item.title + index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.05 * index }}
            >
              <Card className="group glass-card hover-glow h-full overflow-hidden">
                {item.image && (
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border/60 bg-secondary/20">
                    <img
                      src={item.image}
                      alt={`${item.title} image`}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      onError={(e) => {
                        const target = e.currentTarget as HTMLImageElement;
                        target.src = '/placeholder.svg';
                      }}
                      loading="lazy"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    <div className="pointer-events-none absolute bottom-0 left-0 right-0 p-4 opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                      <h3 className="text-base font-semibold">{item.title}</h3>
                      {item.period && (
                        <p className="text-xs text-muted-foreground mt-0.5">{item.period}</p>
                      )}
                    </div>
                  </div>
                )}
                <CardContent className="p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-xl font-semibold">{item.title}</h3>
                      {item.period && (
                        <p className="text-xs text-muted-foreground mt-1">{item.period}</p>
                      )}
                    </div>
                    {item.badge && (
                      <span className="text-xs px-2 py-1 rounded bg-primary/10 text-primary border border-primary/20">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  {item.subtitle && (
                    <p className="text-sm text-muted-foreground mt-1">{item.subtitle}</p>
                  )}
                  {item.description && (
                    <p className="text-sm mt-3 text-muted-foreground">{item.description}</p>
                  )}

                  <div className="mt-5">
                    <Button
                      variant="ghost"
                      className="w-full justify-center hover:bg-secondary/50"
                      onClick={() => openDialog(item)}
                    >
                      View details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      <Footer />
      <BackToTop />

      {/* Lightbox Dialog */}
      <Dialog open={open} onOpenChange={(v) => (v ? setOpen(true) : closeDialog())}>
        <DialogContent className="sm:max-w-[700px]">
          {active && (
            <>
              <DialogHeader>
                <DialogTitle>{active.title}</DialogTitle>
                {active.period && (
                  <DialogDescription>{active.period}</DialogDescription>
                )}
              </DialogHeader>
              {active.image && (
                <div className="relative overflow-hidden rounded-lg border border-border/60">
                  <img
                    src={active.image}
                    alt={`${active.title} large`}
                    className="w-full h-auto object-cover"
                    onError={(e) => {
                      const target = e.currentTarget as HTMLImageElement;
                      target.src = '/placeholder.svg';
                    }}
                  />
                </div>
              )}
              {active.description && (
                <p className="text-sm text-muted-foreground mt-4">
                  {active.description}
                </p>
              )}
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AchievementsPage;


