/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,ts,jsx,tsx}',
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,tsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Light editorial palette (slide deck)
        paper: '#FBF6EE',
        cream: '#F3EAD9',
        ink: '#1B2432',
        'ink-soft': '#43506B',
        coral: '#FF6B4A',
        tealpop: '#0E7C7B',
        goldpop: '#E9A820',
        // Legacy cyber colors kept for older sub-pages/components
        'cyber-dark': '#06080D',
        'cyber-card': '#0B1018',
        'cyber-primary': '#111827',
        'cyber-green': '#00ff88',
        'cyber-cyan': '#00d4ff',
        'cyber-slate': '#64748b',
      },
      fontFamily: {
        display: ['"Fraunces"', '"Space Grotesk"', 'Georgia', 'serif'],
        sans: ['"Inter"', '"Archivo"', 'sans-serif'],
        body: ['"Inter"', '"Archivo"', 'sans-serif'],
        mono: ['"Fira Code"', 'ui-monospace', 'monospace'],
      },
      backgroundImage: {
        'cyber-grid': 'linear-gradient(to bottom, transparent 0%, rgba(255,255,255,0.05) 50%, transparent 100%)',
        'blob-radial': 'radial-gradient(ellipse at 30% 20%, rgba(0,212,255,0.12) 0%, transparent 60%)',
        'blob-green': 'radial-gradient(ellipse at 70% 80%, rgba(0,255,136,0.10) 0%, transparent 60%)',
        'dot-grid': 'radial-gradient(rgba(27,36,50,0.10) 1px, transparent 1.4px)',
      },
      backgroundSize: {
        'dot-grid': '22px 22px',
      },
      animation: {
        'blob-float': 'blobFloat 8s ease-in-out infinite',
        'shimmer': 'shimmer 3s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4,0,0.6,1) infinite',
        'spin-slow': 'spin 14s linear infinite',
      },
      keyframes: {
        blobFloat: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '33%': { transform: 'translate(10px, -20px) scale(1.05)' },
          '66%': { transform: 'translate(-10px, 10px) scale(0.95)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      boxShadow: {
        pop: '0 10px 0 0 rgba(27,36,50,0.92)',
        card: '0 18px 40px -18px rgba(27,36,50,0.28)',
      },
    },
  },
  plugins: [],
};
