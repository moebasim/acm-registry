export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'Roboto', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Fira Code"', 'monospace'],
      },
      colors: {
        gl: {
          border: '#dcdcde',
          bg: '#fafafa',
          surface: '#ffffff',
          text: '#1f1e24',
          muted: '#89888d',
          subtle: '#f4f5f7',
          blue: '#1f75cb',
          'blue-light': '#e9f0fb',
          green: '#108548',
          'green-light': '#ecf4ee',
          purple: '#6b4fbb',
          'purple-light': '#f4f0ff',
          orange: '#c17d10',
          'orange-light': '#fdf1dd',
          red: '#dd2b0e',
          'red-light': '#fdd4cd',
        }
      },
      fontSize: {
        '11': ['11px', '16px'],
        '12': ['12px', '16px'],
        '13': ['13px', '18px'],
      }
    },
  },
  plugins: [],
}
