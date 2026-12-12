/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        display: ['"Bebas Neue"', 'Impact', 'sans-serif'],
        script: ['"Pacifico"', 'cursive'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        vice: {
          night: '#080410',
          plum: '#11071e',
          indigo: '#190b2e',
          violet: '#3a0e54',
          pink: '#ff3b9a',
          magenta: '#d61c77',
          orange: '#ff7847',
          gold: '#ffbe55',
          cyan: '#2df5ff',
          teal: '#0ec7d4',
          cream: '#fff4ea',
          mist: '#cbb8dc',
        },
        dark: {
          DEFAULT: '#080410',
          50: '#11071e',
          100: '#190b2e',
          200: '#261144',
        },
        brand: {
          deep: '#8e145d',
          bright: '#ff3b9a',
          glow: 'rgba(255, 59, 154, 0.45)',
        },
      },
      boxShadow: {
        glow: '0 0 55px -10px rgba(255, 59, 154, 0.48)',
        'glow-sm': '0 0 36px -8px rgba(255, 59, 154, 0.35)',
        'glow-cyan': '0 0 40px -8px rgba(45, 245, 255, 0.42)',
        'glow-sunset': '0 0 65px -10px rgba(255, 120, 71, 0.42)',
        card: '0 25px 60px -15px rgba(4, 1, 10, 0.82)',
      },
      backgroundImage: {
        'vice-sunset':
          'linear-gradient(135deg, #ffbe55 0%, #ff7847 38%, #ff3b9a 75%, #9b2cff 100%)',
        'vice-horizon':
          'linear-gradient(180deg, #080410 0%, #1c0834 32%, #4e1053 60%, #9b1d64 80%, #ff7847 100%)',
        'vice-mesh':
          'radial-gradient(ellipse 90% 55% at 50% -10%, rgba(255, 59, 154, 0.22), transparent 60%), radial-gradient(ellipse 60% 45% at 88% 18%, rgba(255, 120, 71, 0.16), transparent 55%), radial-gradient(ellipse 55% 45% at 12% 75%, rgba(45, 245, 255, 0.1), transparent 55%)',
      },
    },
  },
  plugins: [],
}
