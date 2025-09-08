import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ExternalLink } from 'lucide-react';

const PROJECT_CATEGORIES = [
  { key: 'web', label: 'Web' },
  { key: 'mobile', label: 'Mobile' },
  { key: 'testing', label: 'Software Testing' },
];

const projects = [
  {
    title: 'Nursery Portfolio & anagement System',
    category: 'web',
    image: '/placeholder.svg',
    overview: 'A comprehensive management system for nursery with a Dashboard role-based authentication, enrollment management, and real-time data synchronization.',
    technologies: ['Laravel', 'MySQL', 'Bootstrap', 'PHP', 'JavaScript'],
    demoUrl: '#',
  },
  {
    title: 'AnonMssg',
    category: 'web',
    image: '/Screenshot 2025-09-08 130406.jpg',
    overview: 'Send and receive anonymous messages safely. Connect with others through honest, anonymous communication. Share your thoughts, receive feedback, and build meaningful connections without judgment.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Netlify'],
    demoUrl: 'https://anonmssg.netlify.app/',
  },
  {
    title: 'Mobile Shop App',
    category: 'mobile',
    image: '/placeholder.svg',
    overview: 'A cross-platform mobile app for shopping, built with React Native and integrated with Firebase.',
    technologies: ['React Native', 'Firebase', 'Redux'],
    demoUrl: '#',
  },
  {
    title: 'API Testing Automation',
    category: 'testing',
    image: '/placeholder.svg',
    overview: 'Automated API testing framework using Postman and Java, with CI/CD integration.',
    technologies: ['Java', 'Postman', 'Swagger', 'CI/CD'],
    demoUrl: '#',
  },
  // More projects can be added with appropriate categories
];

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState('web');
  const filteredProjects = projects.filter(p => p.category === selectedCategory);

  return (
    <section id="projects" className="section-padding bg-gradient-to-b from-background to-secondary/20">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
            A showcase of my technical skills and problem-solving abilities through real-world applications
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <div className="flex justify-center gap-4 mb-10 flex-wrap">
          {PROJECT_CATEGORIES.map(cat => (
            <button
              key={cat.key}
              onClick={() => setSelectedCategory(cat.key)}
              className={`px-5 py-2 rounded-full font-semibold transition-colors duration-200 focus:outline-none ${selectedCategory === cat.key ? 'bg-primary text-white shadow-lg' : 'bg-muted/30 text-muted-foreground hover:bg-primary/10'}`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Project Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="glass-card hover-glow group flex flex-col h-full">
                <img
                  src={project.image}
                  alt="Project preview"
                  className="w-full h-40 object-cover rounded-t-xl shadow-md mb-4"
                />
                <CardHeader className="pb-2">
                  <CardTitle className="gradient-text text-lg mb-1">
                    {project.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col space-y-4">
                  <p className="text-muted-foreground text-sm leading-relaxed mb-2">
                    {project.overview}
                  </p>
                  <div>
                    <h4 className="font-semibold mb-2 text-xs uppercase tracking-wider text-primary">Technologies</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <Badge 
                          key={tech} 
                          variant="outline"
                          className="border-primary/30 text-primary text-xs px-2 py-1"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div className="pt-2 mt-auto">
                    <Button 
                      className="w-full bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 h-10 text-sm font-medium"
                      onClick={() => window.open(project.demoUrl, '_blank')}
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Preview
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;