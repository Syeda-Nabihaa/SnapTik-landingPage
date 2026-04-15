// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Primary Palette
        'black': '#000000',
        'white': '#FFFFFF',
        'off-white': '#F5F5F5',
        
        // Coral Accent (replaces TikTok cyan/pink)
        'coral': {
          DEFAULT: '#FF6B6B',
          light: '#FF8A8A',
          dark: '#E05555',
        },
        
        // Surface Shades (Dark Mode)
        'surface': {
          DEFAULT: '#121212',
          light: '#1A1A1A',
          highlight: '#1E1E1E',
          card: '#242424',
          border: '#2A2A2A',
          overlay: '#0D0D0D',
          dark: '#0D0D0D',
        },
        
        // Surface Shades (Light Mode)
        'surface-light': {
          DEFAULT: '#F8F8F8',
          card: '#FFFFFF',
          border: '#E5E5E5',
        },
        
        // Functional Colors
        'alert-red': '#FF3B30',
        'success-green': '#34C759',
        'warning-orange': '#FF9500',
        'live-red': '#FF0000',
        
        // Auth Brand Colors
        'google': {
          blue: '#4285F4',
          red: '#EA4335',
          yellow: '#FBBC05',
          green: '#34A853',
        },
        'apple': {
          dark: '#000000',
          light: '#FFFFFF',
        },
        
        // Status Colors
        'online-green': '#34C759',
        'away-yellow': '#FBBF24',
        'verified-blue': '#20D5EC',
        
        // Text Colors (Dark Mode)
        'text': {
          primary: '#FFFFFF',
          secondary: '#AAAAAA',
          tertiary: '#666666',
          disabled: '#444444',
        },
        
        // Text Colors (Light Mode)
        'text-light': {
          primary: '#000000',
          secondary: '#666666',
          tertiary: '#999999',
        },
        
        // Chat Bubbles
        'chat': {
          sent: '#FF6B6B',
          received: '#2A2A2A',
        },
        
        // Shimmer
        'shimmer': {
          base: '#1E1E1E',
          highlight: '#2E2E2E',
        },
      },
      fontFamily: {
        'display': ['-apple-system', 'BlinkMacSystemFont', '"SF Pro Text"', '"Segoe UI"', 'Roboto', 'Helvetica', 'Arial', 'sans-serif'],
      },
      backgroundImage: {
        'splash-gradient': 'linear-gradient(to bottom, #000000, #1A1A1A, #000000)',
        'primary-button': 'linear-gradient(to right, #FF6B6B, #E05555)',
        'feed-overlay': 'linear-gradient(to bottom, transparent, #CC000000)',
        'live-gradient': 'linear-gradient(to bottom right, #FF6B6B, #FF0000)',
      },
      boxShadow: {
        'glass': '0 2px 8px rgba(0, 0, 0, 0.2)',
        'glass-lg': '0 8px 24px rgba(0, 0, 0, 0.3)',
        'glow-coral': '0 0 20px rgba(255, 107, 107, 0.3)',
      },
      animation: {
        'heart-beat': 'heartBeat 0.5s ease-in-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'pulse-slow': 'pulseSlow 2s ease-in-out infinite',
      },
      keyframes: {
        heartBeat: {
          '0%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.3)' },
          '100%': { transform: 'scale(1)' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        pulseSlow: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
      },
    },
  },
  plugins: [],
};