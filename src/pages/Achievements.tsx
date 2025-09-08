import { motion } from 'framer-motion';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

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
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <section className="section-padding bg-gradient-to-b from-background to-secondary/20 flex-1">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10"
          >
            <h1 className="text-4xl font-bold mb-3">
              <span className="gradient-text">Achievements</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Highlights of academic and personal milestones.
            </p>
            <div className="mt-6 flex justify-center">
              <Button
                className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90"
                onClick={() => navigate('/')}
              >
                Go to Homepage
              </Button>
            </div>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {ACHIEVEMENTS.map((item, index) => (
              <motion.div
                key={item.title + index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.05 * index }}
              >
                <Card className="glass-card hover-glow h-full overflow-hidden">
                  {/* Image section */}
                  {item.image && (
                    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border/60 bg-secondary/20">
                      <img
                        src={item.image}
                        alt={`${item.title} image`}
                        className="h-full w-full object-cover"
                        onError={(e) => {
                          const target = e.currentTarget as HTMLImageElement;
                          target.src = '/placeholder.svg';
                        }}
                        loading="lazy"
                      />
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
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default AchievementsPage;


