# Project Documentation — Muhammad Muiz Portfolio & AI Assistant

## 1. Application Features

- **Responsive Portfolio Interface:**
  - **Hero Section:** Introduces Muhammad Muiz, his IT Support / Help Desk career objective, location, and quick calls-to-action (View Projects, Contact Me, LinkedIn, Resume PDF download, and Ask AI Assistant).
  - **About Me:** Presents his BS Information Technology (BSIT) background at Sindh Madressatul Islam University (SMIU), Saylani IT Support Engineer certification, and ongoing CCNA & AI Agent training alongside structured highlight cards.
  - **Skills & Competencies:** Organizes technical capabilities into 7 categories (*Programming Languages*, *Frontend Development*, *Backend Development*, *Database Management*, *Networking*, *IT Support Tools*, and *Operating Systems*) with live search, category tabs, and "Ask AI" deep-links.
  - **Featured Projects & Labs:** Interactive project cards with category filtering (`All`, `AI & Automation`, `Full-Stack Web`, `IT & Networking`) and an inspect-details modal.
  - **Education & Training:** Filterable (`All`, `Certified`, `In Progress`) and expandable timeline of academic and training milestones.
  - **Dark / Light Theme:** Persistent theme toggle with accessible focus states and keyboard navigation.
- **Persistent Contact Pipeline (Supabase):**
  - Direct contact options (email link, one-click copy email, LinkedIn, downloadable Resume PDF) paired with a validated Contact Form (`Full Name`, `Email Address`, `Subject`, `Message`).
  - Submissions are processed by `POST /api/contact` and stored persistently in Supabase PostgreSQL (`public.portfolio_messages`).
- **Grounded AI Portfolio Assistant (OpenRouter):**
  - Floating chat widget (`ChatWidget`) with starter prompts, conversation history, loading indicator, copy-reply button, reset button, and error handling.
  - Powered by `POST /api/chat` with a strict system prompt grounded in verified profile data (`src/data/profile.ts` / `Profile.pdf`).

---

## 2. Technology Stack

| Layer | Technology |
| --- | --- |
| **Framework** | Next.js 15 (App Router) |
| **UI Library** | React 19 |
| **Language** | TypeScript & JavaScript |
| **Styling** | Tailwind CSS v4, Lucide React icons |
| **Database** | Supabase (PostgreSQL + Row Level Security) |
| **AI Provider** | OpenRouter API (`@openrouter/sdk`) |
| **Hosting / Version Control** | GitHub (`muiz567489-netizen/muiz-portfolio`), Vercel (`https://muiz-portfolio-one.vercel.app`) |

---

## 3. Project Architecture

```text
src/
├── app/
│   ├── layout.tsx              # Root layout, Google Fonts, SEO & OpenGraph metadata
│   ├── globals.css             # Tailwind v4 theme variables & light/dark styles
│   ├── page.tsx                # Main portfolio page assembling all sections
│   ├── test-supabase/page.js   # Supabase connectivity check route
│   └── api/
│       ├── chat/route.ts       # Server-side OpenRouter AI endpoint (POST /api/chat)
│       └── contact/route.ts    # Server-side Supabase contact endpoint (POST /api/contact)
├── components/
│   ├── PortfolioHeader.tsx     # Sticky navigation bar + mobile drawer + theme toggle
│   ├── SkillsSection.tsx       # 7-category searchable & filterable skills grid
│   ├── ProjectsSection.tsx     # Interactive project cards + detail modal
│   ├── EducationSection.tsx    # Filterable & expandable education timeline
│   ├── ContactForm.tsx         # Validated contact form submitting to /api/contact
│   ├── ChatWidget.tsx          # Floating AI chatbot widget calling /api/chat
│   ├── CopyEmailButton.tsx     # Clipboard copy utility for email
│   ├── OpenChatHeroButton.tsx  # Hero CTA that opens the AI chat widget
│   ├── ScrollUtilities.tsx     # Smooth scroll / back-to-top utilities
│   └── ThemeToggle.tsx         # Light/dark mode switcher
├── data/
│   └── profile.ts              # Verified ground-truth profile, skills, projects & education
└── lib/
    └── supabase.js             # Shared Supabase client instance (reused across app)
supabase/
└── portfolio_messages.sql      # SQL schema & RLS policies for public.portfolio_messages
```

### Security & Data Flow
- **AI Chatbot:** Client sends conversation messages to `POST /api/chat`. The Next.js server route validates message length/roles, prepends the grounded system prompt, and calls OpenRouter using `process.env.OPENROUTER_API_KEY` (never exposed to the browser).
- **Contact Form:** Client submits form data to `POST /api/contact`. The server validates all fields (`fullName`, `email`, `subject`, `message`) and inserts the record into `public.portfolio_messages` via the shared Supabase client. Row Level Security allows `INSERT` for `anon`/`authenticated` while revoking public `SELECT`/`UPDATE`/`DELETE` so visitor messages remain private.
