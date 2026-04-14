module.exports = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      boxShadow: {
        glow: '0 0 40px rgba(56,189,248,0.15)',
      },
      backgroundImage: {
        'glass-gradient': 'radial-gradient(circle at top, rgba(96,165,250,0.2), transparent 35%), radial-gradient(circle at bottom right, rgba(168,85,247,0.18), transparent 25%)',
      },
    },
  },
  plugins: [],
};
