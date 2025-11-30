# Setup Guide

## Quick Start

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Initialize Husky (for git hooks)**
   ```bash
   npx husky install
   ```

3. **Add Your Resume**
   - Place your `resume.pdf` file in the `public/` directory
   - It will be accessible at `/resume.pdf`

4. **Configure Contact Form**
   - Option 1: Use Formspree (free)
     - Sign up at https://formspree.io
     - Get your form ID
     - Create `.env` file: `VITE_FORM_ENDPOINT=https://formspree.io/f/YOUR_FORM_ID`
   - Option 2: Use Netlify Forms
     - Add `netlify` attribute to the form in `ContactForm.jsx`
   - Option 3: Create a Vercel serverless function
   - Option 4: Use your own backend endpoint

5. **Update Contact Information**
   - Edit `src/data/contact.js`
   - Update email and social media links

6. **Start Development Server**
   ```bash
   npm run dev
   ```

## Next Steps

- Update content in `src/data/` files
- Customize colors in `src/index.css` (CSS variables)
- Add your project images to `public/project-images/`
- Update meta tags in `index.html`
- Configure deployment (Vercel/Netlify)

## Testing

```bash
# Run all tests
npm run test

# Run E2E tests
npm run test:e2e

# Run with coverage
npm run test:unit
```

## Building for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

