/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: { sans: ['"Plus Jakarta Sans"', 'sans-serif'] },
      colors: {
        primary: { 
          400: '#818cf8', 
          500: '#6366f1', 
          600: '#4f46e5', 
          700: '#4338ca' 
        },
        accent: { 
          400: '#f472b6', 
          500: '#d946ef', 
          600: '#c026d3', 
          700: '#a21caf' 
        },
      },
      backgroundImage: {
        'aurora': 'linear-gradient(135deg, #667eea 0%, #764ba2 25%, #f093fb 50%, #4facfe 75%, #00f2fe 100%)',
        'aurora-hover': 'linear-gradient(135deg, #5a67d8 0%, #6b3fa0 25%, #e589f5 50%, #3d9cf3 75%, #00d9e6 100%)',
        'cosmic': 'linear-gradient(to right, #4facfe 0%, #00f2fe 100%)',
        'sunset': 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
        'ocean': 'linear-gradient(120deg, #a1c4fd 0%, #c2e9fb 100%)',
        'fire': 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        'neon': 'linear-gradient(135deg, #fa71cd 0%, #c471f5 25%, #7571f5 50%, #71b7f5 75%, #71f5f5 100%)',
        'animated-gradient': 'linear-gradient(135deg, #667eea 0%, #764ba2 25%, #f093fb 50%, #4facfe 75%, #00f2fe 100%)',
        'mesh-gradient': 'radial-gradient(at 40% 20%, hsla(28,100%,74%,1) 0px, transparent 50%), radial-gradient(at 80% 0%, hsla(189,100%,56%,1) 0px, transparent 50%), radial-gradient(at 0% 50%, hsla(355,100%,93%,1) 0px, transparent 50%), radial-gradient(at 80% 50%, hsla(340,100%,76%,1) 0px, transparent 50%), radial-gradient(at 0% 100%, hsla(22,100%,77%,1) 0px, transparent 50%), radial-gradient(at 80% 100%, hsla(242,100%,70%,1) 0px, transparent 50%), radial-gradient(at 0% 0%, hsla(343,100%,76%,1) 0px, transparent 50%)',
      },
      boxShadow: {
        'neon': '0 0 30px rgba(99, 102, 241, 0.6), 0 0 60px rgba(217, 70, 239, 0.4)',
        'neon-hover': '0 0 40px rgba(99, 102, 241, 0.8), 0 0 80px rgba(217, 70, 239, 0.6)',
        'card': '0 20px 60px -15px rgba(0, 0, 0, 0.12)',
        'glow': '0 0 20px rgba(99, 102, 241, 0.3)',
        'cosmic': '0 25px 50px -12px rgba(79, 70, 229, 0.25), 0 0 0 1px rgba(255, 255, 255, 0.1)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'blob': 'blob 7s infinite',
        'pulse-glow': 'pulseGlow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'gradient': 'gradient 8s linear infinite',
        'shimmer': 'shimmer 3s linear infinite',
        'bounce-slow': 'bounce 3s infinite',
        'spin-slow': 'spin 8s linear infinite',
        'wiggle': 'wiggle 1s ease-in-out infinite',
        'rotate-border': 'rotateBorder 4s linear infinite',
      },
      keyframes: {
        float: { '0%, 100%': { transform: 'translateY(0) rotate(0deg)' }, '50%': { transform: 'translateY(-25px) rotate(3deg)' } },
        blob: { '0%, 100%': { transform: 'translate(0px, 0px) scale(1) rotate(0deg)' }, '33%': { transform: 'translate(40px, -50px) scale(1.15) rotate(120deg)' }, '66%': { transform: 'translate(-30px, 30px) scale(0.9) rotate(240deg)' } },
        pulseGlow: { '0%, 100%': { opacity: 1, boxShadow: '0 0 20px rgba(99, 102, 241, 0.4)' }, '50%': { opacity: 0.7, boxShadow: '0 0 40px rgba(217, 70, 239, 0.6)' } },
        gradient: { '0%': { backgroundPosition: '0% 50%' }, '50%': { backgroundPosition: '100% 50%' }, '100%': { backgroundPosition: '0% 50%' } },
        shimmer: { '0%': { backgroundPosition: '-1000px 0' }, '100%': { backgroundPosition: '1000px 0' } },
        wiggle: { '0%, 100%': { transform: 'rotate(-3deg)' }, '50%': { transform: 'rotate(3deg)' } },
        rotateBorder: { '0%': { transform: 'rotate(0deg)' }, '100%': { transform: 'rotate(360deg)' } }
      }
    },
  },
  plugins: [],
}