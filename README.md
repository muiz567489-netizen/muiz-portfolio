# Muhammad Muiz — Developer & IT Support Portfolio

A personal portfolio website for **Muhammad Muiz** built with **Next.js 15**, **React 19**, **Tailwind CSS**, **Supabase**, and **OpenRouter AI**.

## Features

- **Hero & About Sections:** Highlights Muhammad Muiz's IT Support certification, SMIU BSIT education, CCNA & AI Agent coursework, and career goals.
- **7-Category Interactive Skills Matrix:** Filterable and searchable skills across Programming Languages, Frontend Development, Backend Development, Database Management, Networking, IT Support Tools, and Operating Systems.
- **Interactive Projects & Labs:** Filterable project cards with detail inspection modals.
- **Education & Training Timeline:** Expandable academic and certification entries.
- **Persistent Contact Form (Supabase):** Server-validated `POST /api/contact` endpoint storing messages in `public.portfolio_messages` with Row Level Security (RLS).
- **Grounded AI Portfolio Assistant (OpenRouter):** Floating chat widget powered by `POST /api/chat` using `OPENROUTER_API_KEY` on the server side only.

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure `.env` (never commit `.env` to Git):
   ```env
   OPENROUTER_API_KEY=your_openrouter_api_key
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```
3. Run `supabase/portfolio_messages.sql` in your Supabase SQL Editor to create the `portfolio_messages` table and RLS policies.
4. Start the development server:
   ```bash
   npm run dev
   ```
