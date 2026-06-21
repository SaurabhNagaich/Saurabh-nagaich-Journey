/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        void: '#0b0a0f',
        screen: '#121018',
        screenRaised: '#1a1722',
        line: '#2a2733',
        amber: '#f5a623',
        amberDim: '#8a5d1f',
        crimson: '#e0394a',
        crimsonDim: '#6e2530',
        cyan: '#4fd6ff',
        cyanDim: '#235a6e',
        text: '#f3eee6',
        muted: '#9b93a0',
        mutedDim: '#615b6b',
      },
      fontFamily: {
        title: ['Anton', 'sans-serif'],
        eyebrow: ['Oswald', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        glowAmber: '0 0 28px rgba(245,166,35,0.45)',
        glowCrimson: '0 0 28px rgba(224,57,74,0.45)',
        glowCyan: '0 0 28px rgba(79,214,255,0.45)',
      },
    },
  },
  plugins: [],
}
