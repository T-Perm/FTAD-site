# FTAD Landing Page

A modern, high-performance landing page for "FTAD" built with Next.js, Tailwind CSS, and Framer Motion.

## Features

- **Killer Hero Section**: Full-screen immersive introduction with neon accents.
- **About Us**: Glassmorphism design with grid layout and smooth animations.
- **Gallery**: Interactive masonry grid with lightbox modal (Framer Motion shared layout animations).
- **Contact**: Functional contact form with floating labels and social links.
- **Responsive Design**: Mobile-first approach using Tailwind CSS.
- **Dark Mode**: Default dark theme with neon blue/cyan accents.

## Tech Stack

- **Framework**: Next.js 15+ (App Router)
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Font**: Geist Sans (Next.js default)

## Getting Started

1.  Install dependencies:
    ```bash
    npm install
    ```

2.  Run the development server:
    ```bash
    npm run dev
    ```

3.  Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

- `src/app/page.tsx`: Main landing page assembling all sections.
- `src/components/`: Reusable components (Hero, About, Gallery, Contact).
- `src/app/globals.css`: Global styles, theme configuration, and custom animations.
