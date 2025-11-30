import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { skills } from '../../data/skills';
import Badge from '../ui/Badge';
import Card from '../ui/Card';

const SkillsGrid = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const skillCategories = [
    { title: 'Frontend', items: skills.frontend },
    { title: 'Backend', items: skills.backend },
    { title: 'Database', items: skills.database },
    { title: 'Messaging', items: skills.messaging },
    { title: 'Cloud', items: skills.cloud },
    { title: 'Testing', items: skills.testing },
    { title: 'DevOps', items: skills.devops },
    { title: 'Monitoring', items: skills.monitoring },
    { title: 'Practices', items: skills.practices },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 15,
      },
    },
  };

  return (
    <motion.div
      ref={ref}
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
    >
      {skillCategories.map((category) => (
        <motion.div key={category.title} variants={itemVariants}>
          <Card hover>
            <h3 className="text-xl font-semibold mb-4">{category.title}</h3>
            <div className="flex flex-wrap gap-2">
              {category.items.map((skill, index) => (
                <motion.div
                  key={skill}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: index * 0.05 }}
                >
                  <Badge variant="default" size="sm">
                    {skill}
                  </Badge>
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default SkillsGrid;

