# Final Assignment Submission Details

- **Assignment Title:** Build and Deploy a Fully Functional Minimum Viable Product (MVP) of a Web Application Using AI-Assisted Development Tools
- **Project Name:** Muhammad Muiz — Developer & IT Support Portfolio with AI Assistant
- **Live Website URL:** https://muiz-portfolio-one.vercel.app
- **GitHub Repository URL:** https://github.com/muiz567489-netizen/muiz-portfolio

---

## Live Deployment Verification Status (`https://muiz-portfolio-one.vercel.app`)

| Component | Live Status | Verified Live Test Results |
| --- | --- | --- |
| **Frontend (Next.js 15 + React 19)** | **Verified Live** | `GET https://muiz-portfolio-one.vercel.app/` returned HTTP `200` and rendered Muhammad Muiz's portfolio. |
| **OpenRouter AI Chatbot (`/api/chat`)** | **Verified Live** | `POST https://muiz-portfolio-one.vercel.app/api/chat` returned an AI-generated, profile-grounded response via OpenRouter API. |
| **Backend Contact API (`/api/contact`)** | **Action Needed on Vercel** | `POST https://muiz-portfolio-one.vercel.app/api/contact` returned HTTP `500` (`"Contact service is not configured on the server."`) because `NEXT_PUBLIC_SUPABASE_URL` and/or `NEXT_PUBLIC_SUPABASE_ANON_KEY` are not yet active in the Vercel deployment environment. |
| **Supabase Database (`portfolio_messages`)** | **Action Needed on Vercel** | `GET https://muiz-portfolio-one.vercel.app/test-supabase` returned HTTP `200` without a successful connection message (`Connected: False`). Database persistence was verified locally, and will work live as soon as `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` are added in Vercel and redeployed. |
