module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'flow': {
          'teal': '#11A3B5',
          'teal-light': '#14C4D9',
          'teal-dark': '#0D8291',
          'black': '#0a0a0a',
          'charcoal': '#141414',
          'graphite': '#1a1a1a',
          'steel': '#2a2a2a',
          'cream': '#f5f5f0',
          'muted': '#9ca3af',
        }
      },
      fontFamily: {
        'display': ['var(--font-space-grotesk)', 'system-ui', 'sans-serif'],
        'body': ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
