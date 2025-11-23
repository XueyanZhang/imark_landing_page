/** @type {import('tailwindcss').Config} */
export default {
    content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
    darkMode: 'class',
    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                serif: ['Playfair Display', 'serif'],
                mono: ['Roboto Mono', 'monospace'],
                hand: ['Caveat', 'cursive'],
            },
            colors: {
                brand: {
                    light: '#4f46e5', // indigo-600
                    DEFAULT: '#4338ca', // indigo-700
                    dark: '#3730a3', // indigo-800
                },
                midnight: {
                    900: '#0f172a', // slate-900
                    950: '#020617', // slate-950
                },
            },
        },
    },
    plugins: [],
};
