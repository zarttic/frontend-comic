export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        comic: {
          paper: "#F5F5F5",
          white: "#FFFFFF",
          black: "#000000",
          gray: {
            100: "#F5F5F5",
            200: "#E5E5E5",
            300: "#D4D4D4",
            400: "#A3A3A3",
            500: "#737373",
            600: "#525252",
            700: "#404040",
            800: "#262626",
            900: "#171717",
          },
        },
      },
      fontFamily: {
        comic: ["KuaiKan", "'Microsoft YaHei'", "sans-serif"],
        hand: ["KuaiKan", "'Microsoft YaHei'", "sans-serif"],
        marker: ["KuaiKan", "'Microsoft YaHei'", "sans-serif"],
        sans: ["KuaiKan", "'Microsoft YaHei'", "sans-serif"],
      },
      borderRadius: {
        comic: "4px",
      },
      boxShadow: {
        sketch: "2px 2px 0px #000000",
        "sketch-lg": "4px 4px 0px #000000",
        "sketch-sm": "1px 1px 0px #000000",
      },
      borderWidth: {
        3: "3px",
      },
      animation: {
        "bounce-sm": "bounce-sm 0.3s ease-out",
        "bounce-md": "bounce-md 0.4s ease-out",
        pop: "pop 0.2s ease-out",
        "sketch-in": "sketch-in 0.3s ease-out",
      },
      keyframes: {
        "bounce-sm": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-4px)" },
        },
        "bounce-md": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        pop: {
          "0%": { transform: "scale(0.95)" },
          "50%": { transform: "scale(1.02)" },
          "100%": { transform: "scale(1)" },
        },
        "sketch-in": {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
