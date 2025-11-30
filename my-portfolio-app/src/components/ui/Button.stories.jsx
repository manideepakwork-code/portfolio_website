import Button from './Button';

export default {
  title: 'UI/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'outline', 'ghost'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
  },
};

export const Primary = {
  args: {
    children: 'Button',
    variant: 'primary',
    size: 'md',
  },
};

export const Secondary = {
  args: {
    children: 'Button',
    variant: 'secondary',
    size: 'md',
  },
};

export const Outline = {
  args: {
    children: 'Button',
    variant: 'outline',
    size: 'md',
  },
};

export const Ghost = {
  args: {
    children: 'Button',
    variant: 'ghost',
    size: 'md',
  },
};

export const Small = {
  args: {
    children: 'Button',
    variant: 'primary',
    size: 'sm',
  },
};

export const Large = {
  args: {
    children: 'Button',
    variant: 'primary',
    size: 'lg',
  },
};

export const Disabled = {
  args: {
    children: 'Button',
    variant: 'primary',
    size: 'md',
    disabled: true,
  },
};

