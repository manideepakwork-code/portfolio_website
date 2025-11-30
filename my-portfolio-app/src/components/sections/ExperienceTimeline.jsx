import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { experience } from '../../data/experience';
import Card from '../ui/Card';
import Badge from '../ui/Badge';

const ExperienceTimeline = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const formatDate = (date) => {
    if (date === 'Present') return 'Present';
    const d = new Date(date);
    return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
  };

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
    hidden: { opacity: 0, x: -30, scale: 0.95 },
    visible: {
      opacity: 1,
      x: 0,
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
      className="space-y-8"
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
    >
      {experience.map((exp) => (
        <motion.div key={exp.id} variants={itemVariants}>
          <Card hover>
            <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
              <div>
                <h3 className="text-2xl font-semibold mb-1">{exp.title}</h3>
                <p className="text-lg text-primary dark:text-primary mb-1">
                  {exp.company}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {exp.location}
                </p>
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400 mt-2 md:mt-0">
                {formatDate(exp.startDate)} - {formatDate(exp.endDate)}
              </div>
            </div>

            {exp.highlights && exp.highlights.length > 0 && (
              <div className="mb-4 flex flex-wrap gap-2">
                {exp.highlights.map((highlight) => (
                  <Badge key={highlight} variant="success" size="sm">
                    {highlight}
                  </Badge>
                ))}
              </div>
            )}

            <ul className="list-disc list-inside space-y-2 text-gray-700 dark:text-gray-300">
              {exp.responsibilities.map((responsibility, index) => (
                <li key={index}>{responsibility}</li>
              ))}
            </ul>
          </Card>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default ExperienceTimeline;

