import Card from './Card';

export default {
  title: 'UI/Card',
  component: Card,
  tags: ['autodocs'],
};

export const Default = {
  args: {
    children: (
      <div>
        <h3 className="text-xl font-semibold mb-2">Card Title</h3>
        <p className="text-gray-600 dark:text-gray-400">
          This is a card component with default styling.
        </p>
      </div>
    ),
  },
};

export const WithHover = {
  args: {
    hover: true,
    children: (
      <div>
        <h3 className="text-xl font-semibold mb-2">Hoverable Card</h3>
        <p className="text-gray-600 dark:text-gray-400">
          This card has hover effects enabled.
        </p>
      </div>
    ),
  },
};

