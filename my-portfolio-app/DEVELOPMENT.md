# Development Guide

## Data Flow Architecture

This portfolio uses a **data-first approach** where all content is stored in `src/data/` files. This allows content updates without code changes.

### Data Files

All content is managed in `src/data/`:

- **experience.js**: Work experience entries
- **skills.js**: Skills organized by category
- **projects.js**: Project portfolio items
- **certifications.js**: Certification credentials
- **achievements.js**: Awards and recognitions
- **contact.js**: Contact information and social links

### Adding Content

#### Adding a New Project

Edit `src/data/projects.js`:

```javascript
export const projects = [
  // ... existing projects
  {
    id: "new-project",
    title: "New Project",
    role: "Your Role",
    description: "Project description",
    tech: ["React", "Node.js"],
    impact: "Impact description",
    github: "https://github.com/...",
    demo: "https://demo.com",
    images: ["/project-images/new-project.png"]
  }
];
```

#### Adding Work Experience

Edit `src/data/experience.js`:

```javascript
export const experience = [
  // ... existing experience
  {
    id: "new-company",
    company: "Company Name",
    title: "Job Title",
    startDate: "2024-01-01",
    endDate: "Present",
    location: "Location",
    responsibilities: [
      "Responsibility 1",
      "Responsibility 2"
    ],
    highlights: [
      "Achievement 1"
    ]
  }
];
```

#### Adding Skills

Edit `src/data/skills.js`:

```javascript
export const skills = {
  // ... existing categories
  newCategory: ["Skill 1", "Skill 2"]
};
```

### Component Structure

- **UI Components** (`src/components/ui/`): Reusable components (Button, Card, Badge, etc.)
- **Layout Components** (`src/components/layout/`): Navbar, Footer, SkipToContent
- **Section Components** (`src/components/sections/`): Page sections (Hero, ProjectsGrid, etc.)
- **Pages** (`src/pages/`): Route components

### Theme System

The theme system uses CSS variables defined in `src/index.css`:

- Light theme: Default CSS variables
- Dark theme: `[data-theme="dark"]` selector

Theme state is managed by Zustand (`src/store/themeStore.js`).

### Routing

Routes are defined in `src/App.jsx` using React Router. Pages are lazy-loaded for code splitting.

### Testing

- **Unit Tests**: `src/test/` - Vitest + React Testing Library
- **E2E Tests**: `e2e/` - Playwright

Run tests:
```bash
npm run test        # Unit tests
npm run test:unit   # With coverage
npm run test:e2e    # E2E tests
```

### Performance Optimization

- Code splitting with `React.lazy()`
- Lazy loading images
- Optimized bundle size
- Lighthouse score target: > 90

### Accessibility

- Semantic HTML elements
- ARIA attributes
- Keyboard navigation
- Screen reader support
- Automated a11y testing with Playwright + axe-core

### Deployment

The project includes configurations for:

- **Vercel**: `vercel.json`
- **Netlify**: `netlify.toml`

Both platforms support automatic deployments from GitHub.

