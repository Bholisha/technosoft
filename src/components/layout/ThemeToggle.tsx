// src/components/ThemeToggle.tsx
import { useEffect, useState } from 'react';
import { Sun, Moon } from 'lucide-react';
import { motion } from 'framer-motion';

export function ThemeToggle() {
  const [theme, setTheme] = useState<'dark' | 'light'>('light');

  // Initial Theme Setup on Mount
  useEffect(() => {
    // 1. localStorage preferences read karein
    const savedTheme = localStorage.getItem('theme') as 'dark' | 'light' | null;
    
    // 2. Default state application setup
    if (savedTheme === 'dark') {
      setTheme('dark');
      // "dark" class add karne se Dark mode activation visible hoga (Humare logic me ye Premium White aur Purple ho jayega)
      document.documentElement.classList.add('dark');
    } else {
      setTheme('light');
      // Default: light means premium dark/purple base. Class remove to show normal base.
      document.documentElement.classList.remove('dark');
    }
  }, []);

  // Handler to toggle theme smoothly
  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);

    // Dynamic application on click
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={toggleTheme}
      // Styling and icons updated to dynamic swap based on current theme state
      className="fixed top-5 right-5 z-[9999] p-3 rounded-full bg-slate-900/80 dark:bg-premium-purple border border-slate-700/50 dark:border-premium-purple backdrop-blur-md shadow-2xl transition-all duration-300 hover:border-cyan-500"
      aria-label="Toggle Theme"
    >
      {theme === 'dark' ? (
        // Premium Purple/White Theme me toggle Moon dikhana chahiye to switch back to deep dark
        <Moon className="w-5 h-5 text-slate-100" />
      ) : (
        // Default Dark/Purple Theme me toggle Sun dikhana chahiye to switch to White/Purple
        <Sun className="w-5 h-5 text-yellow-400" />
      )}
    </motion.button>
  );
}