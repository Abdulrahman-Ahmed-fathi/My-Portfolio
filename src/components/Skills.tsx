import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaBootstrap, FaGitAlt, FaGithub, FaCogs, FaProjectDiagram, FaDatabase, FaPython, FaJava, FaPhp } from 'react-icons/fa';
import { SiCplusplus, SiLaravel, SiJquery, SiNodedotjs, SiExpress, SiMysql, SiMongodb, SiPostgresql, SiTypescript, SiNextdotjs,SiFlutter,SiDart } from 'react-icons/si';
import { motion } from 'framer-motion';

const categories = [
  {
    name: 'Programming Languages',
    color: 'bg-cyan-400',
    skills: [
      { name: 'C++', icon: SiCplusplus, bg: 'bg-[#00599C]' },
      { name: 'Python', icon: FaPython, bg: 'bg-[#3776AB]' },
      { name: 'Java', icon: FaJava, bg: 'bg-[#007396]' },
      { name: 'TypeScript', icon: SiTypescript, bg: 'bg-[#3178C6]' },
      { name: 'JavaScript', icon: FaJs, bg: 'bg-[#F7DF1E]' },
      { name: 'PHP', icon: FaPhp, bg: 'bg-[#777BB4]' },
      { name: 'Dart', icon: SiDart, bg: 'bg-[#00B4AB]' },
      
      //{ name: 'HTML5', icon: FaHtml5, bg: 'bg-[#E34F26]' },
      //{ name: 'CSS3', icon: FaCss3Alt, bg: 'bg-[#1572B6]' },
    ],
  },
  {
    name: 'Frameworks & Tools',
    color: 'bg-pink-400',
    skills: [
      { name: 'Laravel', icon: SiLaravel, bg: 'bg-[#FF2D20]' },
      { name: 'React.js', icon: FaReact, bg: 'bg-[#61DAFB]' },
      { name: 'Next.js', icon: SiNextdotjs, bg: 'bg-[#000000]' },
      { name: 'jQuery', icon: SiJquery, bg: 'bg-[#0769AD]' },
      { name: 'Node.js', icon: SiNodedotjs, bg: 'bg-[#339933]' },
      { name: 'Express.js', icon: SiExpress, bg: 'bg-[#000000]' },
      { name: 'Flutter', icon: SiFlutter, bg: 'bg-[#02569B]' },
      { name: 'Git', icon: FaGitAlt, bg: 'bg-[#F05032]' },
      { name: 'GitHub', icon: FaGithub, bg: 'bg-[#000000]' },
    ],
  },
  {
    name: 'Databases',
    color: 'bg-green-400',
    skills: [
      { name: 'MySQL', icon: SiMysql, bg: 'bg-[#4479A1]' },
      { name: 'MongoDB', icon: SiMongodb, bg: 'bg-[#47A248]' },
      { name: 'PostgreSQL', icon: SiPostgresql, bg: 'bg-[#336791]' },
    ],
  },
  {
    name: 'Core CS Concepts',
    color: 'bg-yellow-400',
    skills: [
      { name: 'Data Structures & Algorithms', icon: FaProjectDiagram, bg: 'bg-[#000000]' },
      { name: 'OOP', icon: FaCogs, bg: 'bg-[#000000]' },
      { name: 'Software Engineering', icon: FaCogs, bg: 'bg-[#000000]' },
      { name: 'API Development', icon: FaDatabase, bg: 'bg-[#000000]' },
    ],
  },
];

const categoryAnimation = {
  initial: { opacity: 0, y: 40 },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration:0.5,
      ease: 'easeInOut' as const,
      staggerChildren: 0.01,
    },
  },
};

const iconAnimation = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  hover: { scale: 1.08, transition: { duration: 0.2 } },
};

const Skills = () => {
  return (
    <section id="skills" className="section-padding bg-gradient-to-b from-background to-secondary/20">
      <div className="container mx-auto max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold mb-4">
            My <span className="gradient-text">Skills Overview</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A quick look at my proficiency in each core skill category.
          </p>
        </motion.div>
        <div className="space-y-10">
          {categories.map((cat) => (
            <motion.div
              key={cat.name}
              variants={categoryAnimation}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="glass-card hover-glow p-6 rounded-2xl shadow-lg"
            >
              <div className="mb-6">
                <h3 className="text-xl font-bold gradient-text text-center">{cat.name}</h3>
              </div>
              <div className="flex flex-wrap gap-6 justify-center items-center">
                {cat.skills.map(({ name, icon: Icon, bg }) => (
                  <motion.div
                    key={name}
                    variants={iconAnimation}
                    whileHover="hover"
                    className="flex flex-col items-center text-center"
                  >
                    <div
                      className={`rounded-2xl ${bg} flex items-center justify-center shadow-lg`}
                      style={{ width: 60, height: 60 }}
                    >
                      <Icon className="w-8 h-8 text-white drop-shadow" />
                    </div>
                    <span className="text-xs text-muted-foreground font-semibold mt-2">{name}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;