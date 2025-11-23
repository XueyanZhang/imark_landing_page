import { useEffect, useState } from 'react';

const words = ['Seen', 'Read', 'Saved', 'Found'];
const fonts = ["'Inter', sans-serif", "'Playfair Display', serif", "'Roboto Mono', monospace", "'Caveat', cursive"];
const lightColors = ['#1f2937', '#4f46e5', '#db2777', '#0891b2', '#7c3aed'];
const darkColors = ['#f8fafc', '#818cf8', '#f472b6', '#22d3ee', '#a78bfa'];

export default function DynamicWord() {
    const [index, setIndex] = useState(0);
    const [isDark, setIsDark] = useState(false);

    useEffect(() => {
        // Check initial theme
        setIsDark(document.documentElement.classList.contains('dark'));

        // Listen for theme changes
        const observer = new MutationObserver(() => {
            setIsDark(document.documentElement.classList.contains('dark'));
        });

        observer.observe(document.documentElement, {
            attributes: true,
            attributeFilter: ['class'],
        });

        // Cycle through words
        const interval = setInterval(() => {
            setIndex((prev) => (prev + 1) % words.length);
        }, 2000);

        return () => {
            observer.disconnect();
            clearInterval(interval);
        };
    }, []);

    return (
        <span
            className="inline-block transition-colors duration-500"
            style={{
                fontFamily: fonts[index],
                color: isDark ? darkColors[index] : lightColors[index],
                lineHeight: 1,
            }}
        >
            {words[index]}
        </span>
    );
}
