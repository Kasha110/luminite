import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        obsidian: "#050507",
        graphite: "#0b0b10",
        carbon: "#121218",
        ash: "#1a1a22",
        platinum: "#d6d6dc",
        fog: "#8b8b95",
        aurum: "#c9a96a",
        aurumHi: "#f1d79a",
        neon: "#7bf1d2",
        plasma: "#bf8cff",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      letterSpacing: {
        wider2: "0.18em",
        widest2: "0.32em",
      },
      backgroundImage: {
        "metallic-gold":
          "linear-gradient(135deg, #7a5a22 0%, #f1d79a 30%, #c9a96a 55%, #f6e6bb 80%, #6a4a1a 100%)",
        "metallic-silver":
          "linear-gradient(135deg, #3a3a42 0%, #e4e4ea 40%, #a8a8b0 60%, #f5f5f8 80%, #2d2d35 100%)",
        "aurora":
          "radial-gradient(1200px 600px at 20% 0%, rgba(191,140,255,0.18), transparent 60%), radial-gradient(800px 500px at 80% 20%, rgba(123,241,210,0.14), transparent 60%), radial-gradient(1000px 700px at 50% 100%, rgba(201,169,106,0.18), transparent 60%)",
        "grid-faint":
          "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
      },
      boxShadow: {
        glass: "inset 0 1px 0 rgba(255,255,255,0.08), 0 20px 60px -20px rgba(0,0,0,0.7)",
        halo: "0 0 0 1px rgba(255,255,255,0.06), 0 30px 80px -20px rgba(191,140,255,0.35)",
      },
      keyframes: {
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        float: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        ticker: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        pulseRing: {
          "0%": { transform: "scale(0.8)", opacity: "0.8" },
          "100%": { transform: "scale(2.4)", opacity: "0" },
        },
      },
      animation: {
        shimmer: "shimmer 6s linear infinite",
        float: "float 6s ease-in-out infinite",
        ticker: "ticker 40s linear infinite",
        pulseRing: "pulseRing 2.4s ease-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
