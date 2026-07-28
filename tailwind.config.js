/** @type {import('tailwindcss').Config} */
module.exports = {
  
  content: [
    "./index.html",
    "./**/*.{html,js}",
  ],
  theme: {
    extend: {

      // ---- CUSTOM KEYFRAMES ----
      
      keyframes: {

        
        "slide-up": {
          "0%":   { opacity: "0", transform: "translateY(40px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },

        
        "slide-in": {
          "0%":   { opacity: "0", transform: "translateX(-40px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },

        
        "scale-in": {
          "0%":   { opacity: "0", transform: "scale(0.8)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },

        // Slow, smooth 360 degree rotation 
        "rotate-slow": {
          "0%":   { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },

        // Organic "blob" shape morphing using border-radius trickery
        morph: {
          "0%, 100%": { borderRadius: "42% 58% 65% 35% / 45% 45% 55% 55%" },
          "50%":      { borderRadius: "65% 35% 40% 60% / 55% 65% 35% 45%" },
        },

        
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%":      { transform: "translateY(-18px)" },
        },

        
        glow: {
          "0%, 100%": { boxShadow: "0 0 20px 0px rgba(249,115,22,0.35)" },
          "50%":      { boxShadow: "0 0 40px 10px rgba(249,115,22,0.55)" },
        },
      },

      // ---- CUSTOM ANIMATIONS ----
      
      animation: {
        "slide-up":   "slide-up 0.8s ease-out both",
        "slide-in":   "slide-in 0.8s ease-out both",
        "scale-in":   "scale-in 0.6s ease-out both",
        "rotate-slow": "rotate-slow 12s linear infinite",
        morph:        "morph 8s ease-in-out infinite",
        float:        "float 6s ease-in-out infinite",
        glow:         "glow 3s ease-in-out infinite",
      },

      
      transformOrigin: {
        center: "center",
      },
    },
  },
  plugins: [],
}
