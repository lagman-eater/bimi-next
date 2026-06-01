/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      screens: {
        header: "1200px",
      },
      fontFamily: {
        "pt-serif": ["PT Serif", "serif"],
        "pt-sans": ["PT Sans", "sans-serif"],
        ubuntu: ["Ubuntu", "sans-serif"],
        montserrat: ["Montserrat", "sans-serif"],
      },
      colors: {
        // Your custom BIMI colors
        "bimi-blue": "#1C41B0", // hsl(229, 82%, 42%)
        "bimi-dark-blue": "#0F2149", // hsl(221, 67%, 20%)
        "bimi-hover-blue": "#2857FE", // hsl(231, 99%, 57%)
        // Semantic colors for Shadcn-like system, referencing CSS vars
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
          dark: "hsl(var(--primary-dark))",
          light: "hsl(var(--primary-light))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
      },
      fontSize: {
        "1.2vw": "1.2vw",
        "3.5vw": "3.5vw",
        "1.3vw": "1.3vw",
        "2.5vw": "2.5vw",
      },
      boxShadow: {
        header: "0 4px 4px rgba(0, 0, 0, 0.25)",
      },
      borderWidth: {
        20: "20px",
      },
      borderRadius: {
        "b-r": "0 0 25px 0",
      },
    },
  },
  plugins: [
    // Optional: Add if you're using Tailwind's animation utilities
    require("tailwindcss-animate"),
  ],
};
