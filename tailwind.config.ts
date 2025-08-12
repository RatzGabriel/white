import type { Config } from "tailwindcss";

const config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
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
        // Core theme colors using CSS variables
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        
        // Brand colors
        brand: {
          primary: "hsl(var(--brand-primary))",
          "primary-dark": "hsl(var(--brand-primary-dark))",
          "primary-light": "hsl(var(--brand-primary-light))",
          "primary-subtle": "hsl(var(--brand-primary-subtle))",
          "primary-active": "hsl(var(--brand-primary-active))",
        },
        
        // Semantic colors
        success: "hsl(var(--success))",
        warning: "hsl(var(--warning))",
        error: "hsl(var(--error))",
        info: "hsl(var(--info))",
        
        // Component colors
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
        
        // Glass morphism utilities
        glass: {
          subtle: "var(--glass-subtle)",
          light: "var(--glass-light)",
          medium: "var(--glass-medium)",
          heavy: "var(--glass-heavy)",
          border: "var(--glass-border)",
        },
        
        // Special accent colors - comprehensive set
        "accent-cyan": "hsl(var(--accent-cyan))",
        "accent-cyan-dark": "hsl(var(--accent-cyan-dark))",
        "accent-cyan-light": "hsl(var(--accent-cyan-light))",
        "accent-purple": "hsl(var(--accent-purple))",
        "accent-purple-dark": "hsl(var(--accent-purple-dark))",
        "accent-purple-light": "hsl(var(--accent-purple-light))",
        "accent-blue": "hsl(var(--accent-blue))",
        "accent-blue-dark": "hsl(var(--accent-blue-dark))",
        "accent-blue-light": "hsl(var(--accent-blue-light))",
        "accent-pink": "hsl(var(--accent-pink))",
        "accent-pink-dark": "hsl(var(--accent-pink-dark))",
        "accent-pink-light": "hsl(var(--accent-pink-light))",
        "accent-yellow": "hsl(var(--accent-yellow))",
        "accent-yellow-dark": "hsl(var(--accent-yellow-dark))",
        "accent-yellow-light": "hsl(var(--accent-yellow-light))",
        "accent-orange": "hsl(var(--accent-orange))",
        "accent-orange-dark": "hsl(var(--accent-orange-dark))",
        "accent-orange-light": "hsl(var(--accent-orange-light))",
        "accent-amber": "hsl(var(--accent-amber))",
        "accent-amber-dark": "hsl(var(--accent-amber-dark))",
        "accent-amber-light": "hsl(var(--accent-amber-light))",
        "accent-emerald": "hsl(var(--accent-emerald))",
        "accent-emerald-dark": "hsl(var(--accent-emerald-dark))",
        "accent-emerald-light": "hsl(var(--accent-emerald-light))",
        "accent-teal": "hsl(var(--accent-teal))",
        "accent-teal-dark": "hsl(var(--accent-teal-dark))",
        "accent-teal-light": "hsl(var(--accent-teal-light))",
        "accent-sky": "hsl(var(--accent-sky))",
        "accent-sky-dark": "hsl(var(--accent-sky-dark))",
        "accent-sky-light": "hsl(var(--accent-sky-light))",
        "accent-indigo": "hsl(var(--accent-indigo))",
        "accent-indigo-dark": "hsl(var(--accent-indigo-dark))",
        "accent-indigo-light": "hsl(var(--accent-indigo-light))",
        "accent-violet": "hsl(var(--accent-violet))",
        "accent-violet-dark": "hsl(var(--accent-violet-dark))",
        "accent-violet-light": "hsl(var(--accent-violet-light))",
        "accent-fuchsia": "hsl(var(--accent-fuchsia))",
        "accent-fuchsia-dark": "hsl(var(--accent-fuchsia-dark))",
        "accent-fuchsia-light": "hsl(var(--accent-fuchsia-light))",
        "accent-rose": "hsl(var(--accent-rose))",
        "accent-rose-dark": "hsl(var(--accent-rose-dark))",
        "accent-rose-light": "hsl(var(--accent-rose-light))",
        "accent-red": "hsl(var(--accent-red))",
        "accent-red-dark": "hsl(var(--accent-red-dark))",
        "accent-red-light": "hsl(var(--accent-red-light))",
        "accent-green": "hsl(var(--accent-green))",
        "accent-green-dark": "hsl(var(--accent-green-dark))",
        "accent-green-light": "hsl(var(--accent-green-light))",
        "accent-lime": "hsl(var(--accent-lime))",
        "accent-lime-dark": "hsl(var(--accent-lime-dark))",
        "accent-lime-light": "hsl(var(--accent-lime-light))",
        
        // Neutral colors
        "neutral-gray": "hsl(var(--neutral-gray))",
        "neutral-gray-dark": "hsl(var(--neutral-gray-dark))",
        "neutral-gray-light": "hsl(var(--neutral-gray-light))",
        "neutral-slate": "hsl(var(--neutral-slate))",
        "neutral-slate-dark": "hsl(var(--neutral-slate-dark))",
        "neutral-slate-light": "hsl(var(--neutral-slate-light))",
        "neutral-zinc": "hsl(var(--neutral-zinc))",
        "neutral-zinc-dark": "hsl(var(--neutral-zinc-dark))",
        "neutral-zinc-light": "hsl(var(--neutral-zinc-light))",
        "neutral-stone": "hsl(var(--neutral-stone))",
        "neutral-stone-dark": "hsl(var(--neutral-stone-dark))",
        "neutral-stone-light": "hsl(var(--neutral-stone-light))",
        
        // Opacity utilities
        "white-5": "var(--white-5)",
        "white-10": "var(--white-10)",
        "white-15": "var(--white-15)",
        "white-20": "var(--white-20)",
        "white-25": "var(--white-25)",
        "white-30": "var(--white-30)",
        "white-40": "var(--white-40)",
        "white-50": "var(--white-50)",
        "white-60": "var(--white-60)",
        "white-70": "var(--white-70)",
        "white-80": "var(--white-80)",
        "white-90": "var(--white-90)",
        "white-95": "var(--white-95)",
        "black-5": "var(--black-5)",
        "black-10": "var(--black-10)",
        "black-15": "var(--black-15)",
        "black-20": "var(--black-20)",
        "black-25": "var(--black-25)",
        "black-30": "var(--black-30)",
        "black-40": "var(--black-40)",
        "black-50": "var(--black-50)",
        "black-60": "var(--black-60)",
        "black-70": "var(--black-70)",
        "black-80": "var(--black-80)",
        "black-90": "var(--black-90)",
        "black-95": "var(--black-95)",
        
        // Gradient colors
        "gradient-start": "hsl(var(--gradient-start))",
        "gradient-middle": "hsl(var(--gradient-middle))",
        "gradient-end": "hsl(var(--gradient-end))",
      },
      backdropBlur: {
        DEFAULT: "var(--glass-blur)",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "fade-in": {
          from: { opacity: "0", transform: "translateY(10px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "slide-in-left": {
          from: { opacity: "0", transform: "translateX(-20px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        "slide-in-right": {
          from: { opacity: "0", transform: "translateX(20px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        "scale-in": {
          from: { opacity: "0", transform: "scale(0.95)" },
          to: { opacity: "1", transform: "scale(1)" },
        },
        "pulse-gentle": {
          "0%": { opacity: "1" },
          "50%": { opacity: "0.8" },
          "100%": { opacity: "1" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in": "fade-in 0.3s ease-out",
        "slide-in-left": "slide-in-left 0.4s ease-out",
        "slide-in-right": "slide-in-right 0.4s ease-out",
        "scale-in": "scale-in 0.2s ease-out",
        "pulse-gentle": "pulse-gentle 2s ease-in-out infinite",
      },
      transitionProperty: {
        'height': 'height',
        'spacing': 'margin, padding',
      },
      transitionDuration: {
        '250': '250ms',
        '350': '350ms',
      },
      transitionTimingFunction: {
        'bounce-gentle': 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;

export default config;