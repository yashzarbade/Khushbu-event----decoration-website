export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Montserrat', 'Poppins', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif']
      },
      colors: {
        brand: {
          900: '#110f0b',
          800: '#1c1a16',
          700: '#2a2722',
          600: '#3c3831'
        },
        gold: '#d4af37',
        rose: '#f4d1c5'
      },
      boxShadow: {
        glow: '0 20px 45px rgba(212, 175, 55, 0.18)'
      }
    }
  },
  plugins: []
};
