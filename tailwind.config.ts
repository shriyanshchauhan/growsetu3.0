import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./client/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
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
        // GrowSetu Brand Colors
        brand: {
          blue: {
            50: "hsl(213, 100%, 97%)",
            100: "hsl(213, 100%, 94%)",
            200: "hsl(213, 100%, 87%)",
            300: "hsl(213, 100%, 77%)",
            400: "hsl(213, 100%, 64%)",
            500: "hsl(213, 100%, 50%)",
            600: "hsl(213, 100%, 43%)",
            700: "hsl(213, 100%, 36%)",
            800: "hsl(213, 100%, 29%)",
            900: "hsl(213, 100%, 22%)",
          },
          green: {
            50: "hsl(142, 76%, 96%)",
            100: "hsl(142, 76%, 91%)",
            200: "hsl(142, 76%, 81%)",
            300: "hsl(142, 76%, 67%)",
            400: "hsl(142, 76%, 53%)",
            500: "hsl(142, 76%, 39%)",
            600: "hsl(142, 76%, 31%)",
            700: "hsl(142, 76%, 25%)",
            800: "hsl(142, 76%, 20%)",
            900: "hsl(142, 76%, 16%)",
          },
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui"],
      },
      keyframes: {
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
