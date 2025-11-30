# Mani Deepak - Portfolio Website

A production-grade, single-page portfolio website built with React, Vite, and Tailwind CSS.

## Features

- 🎨 Modern UI with dark/light theme support
- 📱 Fully responsive design
- ♿ Accessible (WCAG compliant)
- ⚡ Fast and optimized (Lighthouse score > 90)
- 🧪 Comprehensive test coverage
- 🚀 CI/CD with GitHub Actions
- 📦 Code splitting and lazy loading

## Tech Stack

- **Framework**: React 19
- **Build Tool**: Vite
- **Styling**: Tailwind CSS + CSS Variables
- **Routing**: React Router
- **State Management**: Zustand
- **Forms**: react-hook-form + Zod
- **Animations**: Framer Motion
- **Testing**: Vitest + React Testing Library (unit), Playwright (E2E)
- **Linting**: ESLint + Prettier
- **CI/CD**: GitHub Actions

## Getting Started

### Prerequisites

- Node.js 20 or higher
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Build

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

### Testing

```bash
# Run unit tests
npm run test

# Run unit tests with coverage
npm run test:unit

# Run E2E tests
npm run test:e2e
```

### Linting & Formatting

```bash
# Lint code
npm run lint

# Format code
npm run format
```

## Project Structure

```
src/
├── components/
│   ├── ui/           # Reusable UI components
│   ├── layout/       # Layout components (Navbar, Footer)
│   └── sections/     # Page sections
├── data/             # Data files (single source of truth)
├── pages/            # Page components
├── store/            # Zustand stores
└── test/             # Test utilities
```

## Data Management

All content is managed through data files in `src/data/`:

- `experience.js` - Work experience
- `skills.js` - Skills and technologies
- `projects.js` - Project portfolio
- `certifications.js` - Certifications
- `achievements.js` - Achievements and awards
- `contact.js` - Contact information

To update content, simply edit these files - no code changes required!

## Deployment

### Vercel

1. Connect your GitHub repository to Vercel
2. Vercel will automatically detect the Vite configuration
3. Deploy!

### Netlify

1. Connect your GitHub repository to Netlify
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Deploy!

## Performance

- Code splitting with React.lazy()
- Lazy loading images
- Optimized bundle size
- Lighthouse score target: > 90

## Accessibility

- Semantic HTML
- ARIA attributes
- Keyboard navigation
- Screen reader support
- Automated a11y testing with Playwright

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines.

## License

MIT

## Contact

- Email: manideepakwork@gmail.com
- GitHub: [@manideepakwork-code](https://github.com/manideepakwork-code)
- LinkedIn: [Mani Deepak](https://www.linkedin.com/in/mani-deepak-gollapudi-b83196191/)
