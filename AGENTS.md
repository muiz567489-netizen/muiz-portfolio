# AGENTS.md — Muhammad Muiz Portfolio & AI Chatbot

This workspace contains the source materials to build a personal portfolio website for **Muhammad Muiz** with an integrated AI assistant chatbot.

## Workspace Files

- `Profile.pdf` — Source of truth for all personal, educational, certification, and skill details.
- `.env` — Contains `OPENROUTER_API_KEY` for powering the portfolio chatbot. **Never commit `.env` or expose `OPENROUTER_API_KEY` in client-side code.**

---

## 1. Candidate Profile (Ground Truth from `Profile.pdf`)

Use only verified facts from `Profile.pdf`. **Do not invent** fake work experience, fake employers, fake client testimonials, or fabricated project metrics.

- **Name:** Muhammad Muiz
- **Headline:** IT Support Certified | SMIU Student | Building Skills in Networking & Cybersecurity
- **Location:** Karachi Division, Sindh, Pakistan
- **Contact:**
  - **Email:** `muiz567489@gmail.com`
  - **LinkedIn:** `https://www.linkedin.com/in/muhammad-muiz-510103322`
- **Education:**
  - **Sindh Madressatul Islam University (SMIU)** — Bachelor of Science (BS), Information Technology (February 2023 – March 2027)
- **Certifications & Training:**
  - **IT Support Engineer** — Completed 6-month training programme at **Saylani IT Training Programme** (computer hardware, software troubleshooting, operating systems, help desk support).
  - **Currently Pursuing:** **CCNA** and **Vibe Engineering with AI Agent** courses at **Saylani**.
- **Top Skills:**
  - IT Hardware Support
  - Software Installation
  - Technical Support
  - Operating Systems & Software Troubleshooting
  - Help Desk Support
  - Computer Networking (CCNA in progress) & Cybersecurity fundamentals
- **Career Goal:**
  - Seeking entry-level IT Support / Help Desk opportunities to learn, grow, and contribute to a professional team.

---

## 2. Recommended Tech Stack

- **Framework:** Next.js (App Router, TypeScript) — provides both the portfolio frontend and a secure server-side `/api/chat` route in one project.
- **Styling:** Tailwind CSS (or clean modular CSS) with responsive mobile-first design.
- **AI Provider:** OpenRouter (`https://openrouter.ai/api/v1/chat/completions`) using `process.env.OPENROUTER_API_KEY` on the server only.
  - Default model can be configured via `OPENROUTER_MODEL` (e.g., `openai/gpt-4o-mini` or `google/gemini-2.0-flash-001`).

---

## 3. Portfolio Website Requirements

### Design & UX
- Clean, modern, technical aesthetic suited for IT Support, Networking, and Cybersecurity (avoid generic template filler or loud purple-gradient clichés).
- Responsive layout across desktop, tablet, and mobile.
- Smooth section navigation and accessible contrast/focus states.

### Sections to Include
1. **Hero Section:** Name, headline, location, brief intro, and primary CTAs (Email / Contact, LinkedIn, "Ask AI Assistant").
2. **About / Summary:** Clear summary based on `Profile.pdf`.
3. **Skills & Competencies:** Organized into logical groups (e.g., *IT Support & Hardware*, *Systems & Troubleshooting*, *Networking & Cybersecurity*, *AI & Emerging Tech*).
4. **Education & Training:**
   - SMIU — BS Information Technology (Feb 2023 – Mar 2027)
   - Saylani IT Training Programme — IT Support Engineer (6-month programme)
   - Ongoing Saylani courses — CCNA & Vibe Engineering with AI Agent
5. **Contact Section:** Direct `mailto:muiz567489@gmail.com` link, copy-to-clipboard email action, and LinkedIn profile link.

---

## 4. Integrated AI Chatbot Requirements

### Frontend Widget
- Floating toggle button (bottom-right) that opens a clean chat drawer/panel.
- Include 3–4 clickable starter prompts, such as:
  - *"What are Muhammad's core IT skills?"*
  - *"Tell me about his education and certifications."*
  - *"What is he currently learning?"*
  - *"How can I contact Muhammad?"*
- Show loading state while awaiting responses and handle errors gracefully.

### Backend Endpoint (`POST /api/chat`)
- **Security:** Read `OPENROUTER_API_KEY` from server environment (`process.env.OPENROUTER_API_KEY`). Never expose it to the browser or bundle it into `NEXT_PUBLIC_*` variables.
- **Validation:** Validate request body (`messages` array with `role` and `content`), cap conversation length/message size, and sanitize/limit errors returned to the client.
- **System Prompt Grounding:**
  - Instruct the model to act as Muhammad Muiz's portfolio assistant.
  - Embed the verified facts from `Profile.pdf` directly in the system prompt.
  - Instruct the model to answer concisely and professionally, and if asked about anything not in `Profile.pdf` (e.g., salary expectations, unlisted projects, or phone number), state clearly that it is not listed and direct the visitor to `muiz567489@gmail.com` or his LinkedIn.

---

## 5. Security & Repository Hygiene

- Ensure `.gitignore` includes `.env`, `.env.local`, `.env*.local`, `node_modules/`, `.next/`, and build artifacts.
- Never log or echo `OPENROUTER_API_KEY` in console output, responses, or markdown files.

---

## 6. Verification Checklist

Before considering the build complete, the agent should:
1. Run `npm run build` (or typecheck + build) and confirm zero errors.
2. Start the dev server and verify the portfolio renders cleanly on desktop and mobile viewports with no console errors.
3. Test `POST /api/chat` (and the UI chat widget) to confirm it responds using `OPENROUTER_API_KEY` and stays grounded in `Profile.pdf`.
