import { create } from 'zustand';

// Get initial theme from localStorage or default to light
const getInitialTheme = () => {
  if (typeof window === 'undefined') return 'light';
  const stored = localStorage.getItem('theme');
  return stored || 'light';
};

const useThemeStore = create((set) => {
  const initialTheme = getInitialTheme();
  
  // Initialize theme on store creation
  if (typeof window !== 'undefined') {
    document.documentElement.setAttribute('data-theme', initialTheme);
    if (initialTheme === 'dark') {
      document.documentElement.classList.add('dark');
    }
  }

  return {
    theme: initialTheme,
    toggleTheme: () =>
      set((state) => {
        const newTheme = state.theme === 'light' ? 'dark' : 'light';
        if (typeof window !== 'undefined') {
          document.documentElement.setAttribute('data-theme', newTheme);
          document.documentElement.classList.toggle('dark', newTheme === 'dark');
          localStorage.setItem('theme', newTheme);
        }
        return { theme: newTheme };
      }),
    setTheme: (theme) => {
      if (typeof window !== 'undefined') {
        document.documentElement.setAttribute('data-theme', theme);
        document.documentElement.classList.toggle('dark', theme === 'dark');
        localStorage.setItem('theme', theme);
      }
      set({ theme });
    },
  };
});

export default useThemeStore;

