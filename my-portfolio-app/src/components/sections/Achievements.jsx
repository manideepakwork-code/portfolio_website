import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { achievements } from '../../data/achievements';
import Card from '../ui/Card';
import Badge from '../ui/Badge';

const Achievements = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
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
      className="grid grid-cols-1 md:grid-cols-2 gap-6"
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
    >
      {achievements.map((achievement) => (
        <motion.div key={achievement.id} variants={itemVariants}>
          <Card hover>
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-xl font-semibold">{achievement.title}</h3>
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: 'spring', stiffness: 400 }}
              >
                <Badge variant="success" size="sm">
                  {achievement.date}
                </Badge>
              </motion.div>
            </div>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              {achievement.description}
            </p>
            {achievement.tech && achievement.tech.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {achievement.tech.map((tech, index) => (
                  <motion.div
                    key={tech}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Badge variant="default" size="sm">
                      {tech}
                    </Badge>
                  </motion.div>
                ))}
              </div>
            )}
          </Card>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default Achievements;

