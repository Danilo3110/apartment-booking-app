import { Fraunces, Manrope } from 'next/font/google';

// latin-ext has the Serbian letters (č, ć, đ, š, ž).
const fraunces = Fraunces({ subsets: ['latin', 'latin-ext'], variable: '--font-fraunces' });
const manrope = Manrope({ subsets: ['latin', 'latin-ext'], variable: '--font-manrope' });

// Both root layouts (the website and the admin) put this on <html>.
export const fontVariables = `${fraunces.variable} ${manrope.variable}`;
