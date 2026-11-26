# AI Creator Studio — setup guide

This is a starter project, not a fully deployed production AI service.

## 1) Install and run
1. Install Node.js (LTS) from https://nodejs.org/
2. Extract this ZIP.
3. Open a terminal in this folder and run:
   ```bash
   npm install
   cp .env.example .env
   npm run dev
   ```
4. Open the local URL printed by Vite.

## 2) Enable real login
1. Create a project at https://console.firebase.google.com/
2. Add a Web App in Project Settings.
3. In Authentication → Sign-in method, enable Email/Password.
4. Copy the Firebase web config values into `.env`.
5. Restart the dev server.

Firebase email/password login and signup are wired into this starter. Add Firebase authorized domains before deployment.

## 3) Current tool status
- SEO Generator: working starter templates (not an AI API yet).
- Image Prompt Studio: working prompt templates (not an AI API yet).
- Auto Captions: UI/workflow only; requires a speech-to-text API and secure server-side file processing.
- Text to Voice: UI/workflow only; requires a text-to-speech API and secure server-side processing.
- YouTube Creator: currently uses the SEO template generator.

## 4) Connect real AI safely
Create backend endpoints for each AI feature. Store provider API keys only on the backend (never in browser code or VITE_ environment variables). Add upload limits, authentication checks, rate limits, usage quotas, file validation, and deletion/retention rules before accepting user videos.

## 5) Deploy
Build with `npm run build`, then deploy the project to https://vercel.com/ or another static hosting provider. Add the same public Firebase web config as deployment environment variables and add the deployed domain to Firebase Authentication → Settings → Authorized domains.

## Before public launch
Add privacy policy, terms, contact/support details, abuse controls, monitoring, and a budget cap for paid AI APIs. Do not promise unlimited free processing.
