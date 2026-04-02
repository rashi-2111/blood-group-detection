/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    colors: {
      primary: 'hsl(190 95% 35%)',
      'primary-foreground': 'hsl(0 0% 100%)',
      secondary: 'hsl(25 95% 53%)',
      'secondary-foreground': 'hsl(0 0% 100%)',
      muted: 'hsl(210 4% 97%)',
      'muted-foreground': 'hsl(210 4% 25%)',
      accent: 'hsl(25 95% 53%)',
      'accent-foreground': 'hsl(0 0% 100%)',
      destructive: 'hsl(0 84% 60%)',
      'destructive-foreground': 'hsl(0 0% 100%)',
      border: 'hsl(210 4% 90%)',
      input: 'hsl(210 4% 98%)',
      ring: 'hsl(190 95% 35% / 0.5)',
      background: 'hsl(0 0% 100%)',
      foreground: 'hsl(210 4% 25%)',
      'chart-1': 'hsl(190 95% 45%)',
      'chart-2': 'hsl(25 95% 53%)',
      'chart-3': 'hsl(140 65% 45%)',
      'chart-4': 'hsl(0 84% 60%)',
      'chart-5': 'hsl(280 65% 55%)',
      sidebar: 'hsl(0 0% 100%)',
      'sidebar-foreground': 'hsl(210 4% 25%)',
      'sidebar-primary': 'hsl(190 95% 35%)',
      'sidebar-primary-foreground': 'hsl(0 0% 100%)',
      'sidebar-accent': 'hsl(210 4% 98%)',
      'sidebar-accent-foreground': 'hsl(210 4% 25%)',
      'sidebar-border': 'hsl(210 4% 90%)',
      'sidebar-ring': 'hsl(190 95% 35% / 0.5)',
    },
  },
  plugins: [
    require('tailwindcss-animate'),
  ],
  future: {
    hoverOnlyWhenSupported: true,
  },
  // Force Tailwind to use only HSL colors and avoid modern color functions
  experimental: {
    optimizeUniversalDefaults: false,
  },
}

export default config
