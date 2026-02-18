/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                thuraya: {
                    primary: '#0B0E14', // Deep Space Blue
                    secondary: '#D4AF37', // Starlight Gold
                    accent: '#1F2937', // Dark Gray
                    blue: '#1e3a8a',
                }
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                display: ['Orbitron', 'sans-serif'],
            },
            backgroundImage: {
                'hero-pattern': "url('/src/assets/hero-bg.jpg')",
            }
        },
    },
    plugins: [],
}
