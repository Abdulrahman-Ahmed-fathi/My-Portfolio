import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogTrigger, DialogContent } from '@/components/ui/dialog';

const MAIN_CATEGORIES = [
  { key: 'professional', label: 'Professional Experience' },
  { key: 'leadership', label: 'Leadership & Volunteering' },
];

const PROFESSIONAL_SUBCATEGORIES = [
  { key: 'web', label: 'Web' },
  // { key: 'mobile', label: 'Mobile' },
  { key: 'testing', label: 'Testing' },
];

// Map each experience to a subcategory for Professional Experience
const professionalExperiences = [
  {
    title: 'Backend Development Trainee',
    company: 'Information Technology Institute (ITI)',
    period: '2024',
    description: 'Intensive backend development training focusing on modern web technologies and best practices.',
    achievements: [
      'Mastered server-side development fundamentals',
      'Built RESTful APIs and database integration',
      'Learned modern backend frameworks and tools',
      'Participated in team-based development projects',
    ],
    technologies: ['PHP', 'Laravel', 'MySQL', 'REST APIs'],
    subcategory: 'web',
     image: '/public/PHP Certification.jpg', // Certificate image
  },
  {
    title: 'DEPI - full stack PHP web developer  ',
    company: 'Ministry of Communications',
    period: '6 monthes - 2024',
    description: 'Developed a robust nursery management system with custom dashboards, real-time data sync, and seamless user experiences for admins, parents, and teachers.',
    achievements: [
      'Delivered a full-featured web app that streamlined nursery operations.',
      'Designed tailored dashboards for admins, parents, and teachers.',
      
      'Built and tested RESTful APIs for smooth module integration.',
      'Ensured quality with Postman and RestAssured testing.',
      
    ],
    technologies: ['Laravel', 'PHP', 'MySQL', 'Bootstrap', 'jQuery'],
    subcategory: 'web',
    image:'/public/DEPI.jpg', // Certificate image
  },
  {
    title: 'Software Testing Internship',
    company: 'WinjiGo - ITWorx Education International Company',
    period: '2024',
    description: 'Specialized in API testing using industry-standard tools and automated testing frameworks.',
    achievements: [
      'Conducted comprehensive API testing using Postman and Swagger',
      'Developed automated test scripts using Java with OOP principles',
      'Worked in Agile development environment with sprint methodology',
      'Collaborated with cross-functional teams for quality assurance',
    ],
    technologies: ['Java', 'Postman', 'Swagger', 'REST APIs', 'Agile'],
    subcategory: 'testing',
    image: '/public/Internship Certification.jpg', // Certificate image
  },
  // Add more and assign subcategory as needed
];

const leadershipExperiences = [
  {
    title: 'Head of Web Development',
    company: 'IEEE NUB Branch',
    period: '2023 - Present',
    description: 'Leading web development initiatives and managing technical events for the student community.',
    achievements: [
      'Led web development team and organized technical events',
      'Managed team building activities and knowledge sharing',
      'Mentored junior developers and students',
      'Coordinated technical workshops and seminars',
    ],
    technologies: ['Team Leadership', 'Web Development', 'Event Management'],
    image: '/placeholder.svg', // Certificate image
  },
  {
    title: 'ICPC Technical Team Member',
    company: 'Competitive Programming',
    period: '2022 - Present',
    description: 'Problem-solving mentor and competitive programming enthusiast.',
    achievements: [
      'Mentored students in algorithmic problem solving',
      'Participated in competitive programming contests',
      'Developed advanced problem-solving techniques',
      'Contributed to programming contest preparation',
    ],
    technologies: ['C++', 'Algorithms', 'Data Structures', 'Problem Solving'],
    image: '/placeholder.svg', // Certificate image
  },
  {
    title: 'President of Scientific Committee',
    company: 'Student Union',
    period: '2023 - 2024',
    description: 'Leading scientific activities and academic initiatives within the student community.',
    achievements: [
      'Organized academic conferences and scientific events',
      'Coordinated research presentations and competitions',
      'Facilitated collaboration between students and faculty',
      'Promoted scientific excellence and innovation',
    ],
    technologies: ['Event Management', 'Academic Leadership', 'Research Coordination'],
    image: '/placeholder.svg', // Certificate image
  },
];

const Experience = () => {
  const [mainCategory, setMainCategory] = useState('professional');
  const [subCategory, setSubCategory] = useState('web');
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  // Filtered data
  const filteredProfessional = professionalExperiences.filter(e => e.subcategory === subCategory);
  const showProfessional = mainCategory === 'professional';
  const showLeadership = mainCategory === 'leadership';

  return (
    <section id="experience" className="section-padding">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold mb-4">
            Experience & <span className="gradient-text">Leadership</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
            My journey through professional experience and leadership roles
          </p>
        </motion.div>

        {/* Main Category Filter */}
        <div className="flex justify-center gap-4 mb-8 flex-wrap">
          {MAIN_CATEGORIES.map(cat => (
            <button
              key={cat.key}
              onClick={() => setMainCategory(cat.key)}
              className={`px-5 py-2 rounded-full font-semibold transition-colors duration-200 focus:outline-none ${mainCategory === cat.key ? 'bg-primary text-white shadow-lg' : 'bg-muted/30 text-muted-foreground hover:bg-primary/10'}`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Subcategory Filter for Professional Experience */}
        {showProfessional && (
          <div className="flex justify-center gap-4 mb-10 flex-wrap">
            {PROFESSIONAL_SUBCATEGORIES.map(sub => (
              <button
                key={sub.key}
                onClick={() => setSubCategory(sub.key)}
                className={`px-5 py-2 rounded-full font-semibold transition-colors duration-200 focus:outline-none ${subCategory === sub.key ? 'bg-primary text-white shadow-lg' : 'bg-muted/30 text-muted-foreground hover:bg-primary/10'}`}
              >
                {sub.label}
              </button>
            ))}
          </div>
        )}

        {/* Experience Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {showProfessional && filteredProfessional.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="glass-card hover-glow group flex flex-col h-full">
                <Dialog>
                  <DialogTrigger asChild>
                    <img
                      src={item.image}
                      alt={`Certificate for ${item.title}`}
                      className="w-full h-40 object-cover rounded-t-xl shadow-md mb-4 cursor-pointer hover:scale-105 transition-transform duration-200"
                      onClick={() => setPreviewImage(item.image)}
                    />
                  </DialogTrigger>
                  <DialogContent onOpenAutoFocus={e => e.preventDefault()} className="max-w-2xl p-0 bg-transparent border-none shadow-none flex items-center justify-center">
                    <img
                      src={previewImage || item.image}
                      alt={`Full certificate for ${item.title}`}
                      className="max-h-[80vh] max-w-full rounded-lg shadow-2xl"
                      onClick={() => setPreviewImage(null)}
                    />
                  </DialogContent>
                </Dialog>
                <CardHeader className="pb-2">
                  <CardTitle className="gradient-text text-lg mb-1">
                    {item.title}
                  </CardTitle>
                  <CardDescription className="text-sm font-medium">
                    {item.company}
                  </CardDescription>
                  <Badge 
                    variant="outline" 
                    className="border-primary/30 text-primary self-start text-xs mt-2"
                  >
                    {item.period}
                  </Badge>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col space-y-4">
                  <p className="text-muted-foreground text-sm leading-relaxed mb-2">
                    {item.description}
                  </p>
                  <div>
                    <h4 className="font-semibold mb-2 text-xs uppercase tracking-wider text-primary">Key Achievements</h4>
                    <ul className="list-disc pl-5 space-y-1 text-xs text-muted-foreground">
                      {item.achievements.map((ach, i) => (
                        <li key={i}>{ach}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2 text-xs uppercase tracking-wider text-primary">Technologies</h4>
                    <div className="flex flex-wrap gap-2">
                      {item.technologies.map((tech) => (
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
                </CardContent>
              </Card>
            </motion.div>
          ))}
          {showLeadership && leadershipExperiences.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="glass-card hover-glow group flex flex-col h-full">
                {/* No image for Leadership & Volunteering */}
                <CardHeader className="pb-2">
                  <CardTitle className="gradient-text text-lg mb-1">
                    {item.title}
                  </CardTitle>
                  <CardDescription className="text-sm font-medium">
                    {item.company}
                  </CardDescription>
                  <Badge 
                    variant="outline" 
                    className="border-primary/30 text-primary self-start text-xs mt-2"
                  >
                    {item.period}
                  </Badge>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col space-y-4">
                  <p className="text-muted-foreground text-sm leading-relaxed mb-2">
                    {item.description}
                  </p>
                  <div>
                    <h4 className="font-semibold mb-2 text-xs uppercase tracking-wider text-primary">Key Achievements</h4>
                    <ul className="list-disc pl-5 space-y-1 text-xs text-muted-foreground">
                      {item.achievements.map((ach, i) => (
                        <li key={i}>{ach}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2 text-xs uppercase tracking-wider text-primary">Technologies</h4>
                    <div className="flex flex-wrap gap-2">
                      {item.technologies.map((tech) => (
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
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;