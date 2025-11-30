import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { certifications } from '../../data/certifications';
import Card from '../ui/Card';
import Badge from '../ui/Badge';

const CertificationsGrid = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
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
      {certifications.map((cert) => (
        <motion.div key={cert.id} variants={itemVariants}>
          <Card hover={cert.url !== '#'}>
            <h3 className="text-xl font-semibold mb-2">{cert.title}</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-2">
              {cert.issuer}
            </p>
            <Badge variant="default" size="sm" className="mb-4">
              {cert.year}
            </Badge>
            {cert.url !== '#' && (
              <motion.a
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary dark:text-primary hover:underline text-sm font-medium inline-block"
                whileHover={{ x: 5 }}
                transition={{ type: 'spring', stiffness: 400 }}
              >
                View Certificate →
              </motion.a>
            )}
          </Card>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default CertificationsGrid;

