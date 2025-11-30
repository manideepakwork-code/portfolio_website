import { motion } from 'framer-motion';

const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  onClick,
  href,
  to,
  type = 'button',
  disabled = false,
  className = '',
  as,
  download,
  ...props
}) => {
  const baseClasses =
    'inline-flex items-center justify-center font-medium rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary disabled:opacity-50 disabled:cursor-not-allowed';

  const variants = {
    primary:
      'bg-primary text-white hover:bg-primary-dark dark:bg-primary dark:hover:bg-primary-dark',
    secondary:
      'bg-secondary text-white hover:bg-secondary-dark dark:bg-secondary dark:hover:bg-secondary-dark',
    outline:
      'border-2 border-primary text-primary hover:bg-primary hover:text-white dark:border-primary dark:text-primary dark:hover:bg-primary dark:hover:text-white',
    ghost:
      'text-primary hover:bg-primary/10 dark:text-primary dark:hover:bg-primary/20',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
  };

  const classes = `${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`;

  const motionProps = {
    className: classes,
    whileHover: disabled
      ? {}
      : {
          scale: 1.05,
          y: -2,
          transition: { type: 'spring', stiffness: 400, damping: 17 },
        },
    whileTap: disabled ? {} : { scale: 0.95, y: 0 },
    transition: { type: 'spring', stiffness: 400, damping: 17 },
    ...props,
  };

  // If 'as' prop is provided (for React Router Link), use it
  if (as) {
    const Component = as;
    return (
      <motion.div {...motionProps}>
        <Component to={to || href} className="w-full h-full flex items-center justify-center">
          {children}
        </Component>
      </motion.div>
    );
  }

  // Regular anchor tag
  if (href) {
    return (
      <motion.a
        href={href}
        download={download}
        {...motionProps}
      >
        {children}
      </motion.a>
    );
  }

  // Regular button
  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      {...motionProps}
    >
      {children}
    </motion.button>
  );
};

export default Button;

