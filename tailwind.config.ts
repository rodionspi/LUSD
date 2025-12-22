import type { Config } from "tailwindcss";

// Responsive setup: adds an "xs" breakpoint and keeps Tailwind defaults above it
const config: Config = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    screens: {
      xs: "480px", // phones in landscape / small devices
      sm: "640px", // small tablets
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px",
    },
    extend: {},
  },
  plugins: [],
};

export default config;
