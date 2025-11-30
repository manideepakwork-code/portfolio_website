import Badge from './Badge';

export default {
  title: 'UI/Badge',
  component: Badge,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'secondary', 'success', 'warning', 'error'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
  },
};

export const Default = {
  args: {
    children: 'Badge',
    variant: 'default',
    size: 'md',
  },
};

export const Secondary = {
  args: {
    children: 'Badge',
    variant: 'secondary',
    size: 'md',
  },
};

export const Success = {
  args: {
    children: 'Badge',
    variant: 'success',
    size: 'md',
  },
};

export const Small = {
  args: {
    children: 'Badge',
    variant: 'default',
    size: 'sm',
  },
};

export const Large = {
  args: {
    children: 'Badge',
    variant: 'default',
    size: 'lg',
  },
};

