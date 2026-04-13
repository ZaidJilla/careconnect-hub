# CareConnect Hub — Claude Code Guidelines

### ⛔ CRITICAL: NEVER Hardcode Secrets or IDs

**NEVER write API keys, tokens, passwords, project IDs, org IDs, or any identifier in code.** This includes Vercel project/org IDs, Supabase URLs, Discord IDs, database connection strings, and any other infrastructure identifier. ALL must go in `.env`.

```javascript
// ❌ WRONG
const API_KEY = "AIzaSy...";

// ✅ CORRECT
const API_KEY = process.env.GOOGLE_API_KEY;
```

**When creating scripts with API keys:**
1. Use `process.env` (Node.js) or `os.environ.get()` (Python)
2. Load from `.env` file using `dotenv`
3. Add variable to `.env.example` with placeholder
4. Verify `.env` is in `.gitignore`

**If you accidentally commit a secret:**
1. Revoke the key IMMEDIATELY
2. Generate new key
3. Update `.env`
4. Old key is compromised forever (git history)

## Project Overview
A healthcare platform connecting patients with providers, with AI-powered intake,
provider matching, and appointment booking. Built with React + Vite + Tailwind CSS v4.

## Tech Stack
- React 19 + Vite
- Tailwind CSS v4 (uses @tailwindcss/vite plugin — no tailwind.config.js)
- React Router v6 for navigation
- Anthropic Claude API for AI features (claude-sonnet-4-20250514)
- No backend — all state managed in React, mock auth only

## Project Structure
src/
  pages/
    Login.jsx
    PatientDashboard.jsx
    RequestForm.jsx
    AIChat.jsx
    ProviderMatch.jsx
    AdminDashboard.jsx
    ProviderDashboard.jsx
  components/
    Navbar.jsx
    StatusBadge.jsx
    ProviderCard.jsx
  context/
    AppContext.jsx        # global state: user, role, requests, appointments
  lib/
    claude.js            # Anthropic API helper functions

## User Roles & Mock Credentials
| Role     | Email                | Password |
|----------|----------------------|----------|
| Patient  | patient@care.com     | demo123  |
| Provider | provider@care.com    | demo123  |
| Admin    | admin@care.com       | demo123  |

After login, route each role to their own dashboard.

## Core Features
1. Login page — role-based (Patient / Provider / Admin)
2. Patient request form — service type, description, urgency, preferred time
3. AI intake chatbot — Claude API, asks 3-5 follow-up questions, outputs structured summary
4. Provider matching — Claude API recommends top 3 providers with reasoning, shown as cards
5. Appointment booking — confirm booking, status updates (Pending / Confirmed / Completed)
6. Provider dashboard — view assigned requests, AI-generated patient summary per request
7. Admin dashboard — all users table, all requests, system stats, high urgency filter

## AI Features (use Anthropic API)
### Intake Chatbot (AIChat.jsx)
System prompt: "You are a medical intake assistant for CareConnect Hub. Ask the patient
3-5 short follow-up questions to clarify their healthcare need, urgency, and availability.
Be concise and warm. After they answer, output a structured summary in this exact format:
Service Type: [x], Urgency: [x], Symptoms/Issue: [x], Preferred Time: [x], Notes: [x].
Then say: Your intake is complete. Finding your best providers now..."

### Provider Matching (ProviderMatch.jsx)
Inject the patient's intake summary and match against 8 hardcoded mock providers.
Return JSON: [{name, specialty, rating, availability, reason}]
Display as cards with name, specialty badge, star rating, availability, AI reasoning.

### Patient Summary for Providers (ProviderDashboard.jsx)
Summarize the patient request in under 80 words, clinical and concise.

## Design Rules
- Color palette: white background, #0EA5E9 (sky blue) primary, #0F172A dark text
- Card-based layouts throughout
- Status badges: yellow = Pending, green = Confirmed, red = Declined/Completed
- Mobile-friendly (min 375px)
- Loading spinners during all API calls with text "CareConnect AI is thinking..."
- Toast notifications: green for success, red for errors, yellow for pending

## Build Order
1. Set up React Router + AppContext global state
2. Build Login page + routing logic
3. Build Patient flow: Dashboard → RequestForm → AIChat → ProviderMatch → booking confirmation
4. Build Provider Dashboard
5. Build Admin Dashboard
6. Wire up all status updates across dashboards
7. Polish: mobile, toasts, loading states, error handling

## Rules for Claude Code
- Never use localStorage or sessionStorage
- Keep all state in AppContext
- Always handle API errors gracefully with fallback UI
- Use /clear between major features to keep context clean
- Commit to Git after each completed screen
- Use Tailwind utility classes only — no custom CSS files
- Keep each component under 200 lines, split if larger