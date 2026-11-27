# Nikhil Raj — Portfolio

A personal portfolio built with Next.js 16, React 19, Tailwind CSS v4 and Framer Motion.

## Experience highlights

- **Command palette** (`Ctrl/⌘ + K` or `/`): jump to sections, open any case study, copy the email, download the résumé, toggle the theme, or ask the AI anything.
- **Interactive shell**: a working terminal on the home page (`help`, `projects`, `open sahayak`, `sudo hire nikhil`…) with history and tab completion.
- **Nikhil AI**: a portfolio assistant grounded in `src/data/portfolio.ts`, with optional OpenAI fallback via `AI_API_KEY`.
- **Skill explorer**: choose a skill to see the real projects that use it.
- **Filterable project grid** with generated cover art for projects without screenshots, and a full case-study page per project.
- Live neural-network hero canvas, scroll-drawn timeline, certificate lightbox, animated light/dark theme switch, and reduced-motion support throughout.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Editing content

All portfolio content lives in `src/data/portfolio.ts`: profile, skills, projects, journey and certificates. Each project can set an `imageUrl`; projects without one get a generated cover from their `motif` and `hue`. Social links and email are configured in `src/config/site.ts` (or the `NEXT_PUBLIC_*` environment variables).

## Contact Inbox

Contact submissions are stored in PostgreSQL through Prisma. Create a PostgreSQL database with a hosted provider (for example, Neon or Supabase), then copy `.env.example` to `.env.local` and set `DATABASE_URL`, `ADMIN_PASSWORD`, and `ADMIN_SESSION_SECRET`. Apply the schema locally with `npx prisma migrate deploy`. Production builds also apply pending migrations, so configure these values in Vercel before deploying.

Portfolio content is versioned in `src/data/portfolio.ts` and ships with the app from GitHub. Contact messages are private runtime data stored in hosted PostgreSQL, not committed to GitHub; the deployed filesystem is not persistent storage. Never commit `.env.local` or database credentials.

Generate a session secret with `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`. Choose a strong, unique admin password. Open `/admin` to review messages.

Reply drafts are saved with each message. “Open email draft” fills in the sender, subject, and response in your default mail app; send it there, then mark the message as replied in the inbox.

### Contact email automation

The contact form can send an automatic acknowledgment to the sender and a new-request notification to the site owner. Create a Resend account, verify the domain used by `CONTACT_FROM_EMAIL`, and configure `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, and `CONTACT_NOTIFICATION_EMAIL` in `.env.local` and in the deployment environment. Set `CONTACT_AUTOREPLY_MESSAGE` to customize the acknowledgment. Email delivery is optional; a submission is still saved if email is not configured or delivery fails.
