/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                "primary": "#0c213c",
                "accent-orange": "#FF6B00",
                "background-light": "#f6f7f8",
                "background-dark": "#121820",
                "slate-custom": "#1e293b",
            },
            fontFamily: {
                "display": ["Public Sans", "sans-serif"],
                "sans": ["Public Sans", "sans-serif"]
            },
            borderRadius: {
                "DEFAULT": "0.25rem",
                "lg": "0.5rem",
                "xl": "0.75rem",
                "full": "9999px"
            },
        },
    },
    plugins: [
        require('@tailwindcss/forms'),
        require('@tailwindcss/container-queries'),
    ],
}
