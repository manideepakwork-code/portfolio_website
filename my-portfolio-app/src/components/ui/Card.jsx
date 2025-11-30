import { motion } from 'framer-motion';

const Card = ({
  children,
  className = '',
  hover = false,
  onClick,
  initial = { opacity: 0, y: 20 },
  animate = { opacity: 1, y: 0 },
  transition = { duration: 0.5 },
  ...props
}) => {
  const baseClasses =
    'bg-background dark:bg-background-dark border border-gray-200 dark:border-gray-700 rounded-lg shadow-sm p-6 transition-all';

  const classes = `${baseClasses} ${className}`;

  const cardVariants = {
    initial,
    animate,
    hover: hover
      ? {
          y: -8,
          scale: 1.02,
          boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
          transition: { duration: 0.3, ease: 'easeOut' },
        }
      : {},
    tap: { scale: 0.98 },
  };

  if (onClick || hover) {
    return (
      <motion.div
        className={classes}
        onClick={onClick}
        variants={cardVariants}
        initial="initial"
        animate="animate"
        whileHover="hover"
        whileTap="tap"
        transition={transition}
        {...props}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      className={classes}
      initial={initial}
      animate={animate}
      transition={transition}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default Card;

