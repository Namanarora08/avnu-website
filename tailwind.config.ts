import type { Config } from "tailwindcss";
const config: Config = { content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"], theme: { extend: { colors: { paper: "#FFF9F3", blush: "#F7E5E5", rose: "#C88791", ink: "#493B38", muted: "#9B8580", line: "#EADBD4" }, fontFamily: { serif: ["var(--font-serif)"], sans: ["var(--font-sans)"], script: ["var(--font-script)"] } } }, plugins: [] };
export default config;
