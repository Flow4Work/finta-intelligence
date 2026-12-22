# Finta Intelligence

A data-backed growth workspace built for the **Finta - Creator Partnerships & Influencer Marketing Lead** role.

- Live demo: https://finta-intelligence.vercel.app
- Job posting: https://finta.ai/careers/creator-partnerships-influencer-marketing-lead

> Unofficial portfolio by Leo Park. Not affiliated with Finta. Built from public data only; all figures are public estimates and observations collected on 2026-12-22.

## What's inside

| Section | Contents |
| --- | --- |
| Overview | Monthly traffic estimate (24.4K visits, +34.5% MoM) with channel mix, 4 own reviews plus 17 competitor reviews, and a competitor benchmark across Affinity, Attio, DocSend, Papermark, folk, OpenVC, Fundraisly, EVE and Angel Match |
| Creator Scout | 94 YouTube creators scored for outreach fit, based on 1,124 sampled uploads |
| Growth Research | 182 tracked keywords, 31 community mentions and 15 partner and channel profiles from the research snapshot |
| Plan | 90-day roadmap for the role in 20 tasks |

Finta (finta.ai) is an AI relationship-intelligence and deal workspace: its chief-of-staff agent Aurora maps who knows who across connected inbox and calendar history so founders and relationship-led teams can find warm paths, run a CRM, share deal rooms and close deals.

The live demo is read-only: every visitor gets a viewer session, with no sign-in and no access code. English is the default language; Korean is a toggle.

## Stack

Next.js 16 (App Router) - React 19 - TypeScript - Tailwind CSS 4 - SQLite (node:sqlite)

## Run locally

```bash
npm install
npm run dev     # http://127.0.0.1:6121
```
The database snapshot used by the demo lives in `seed/workspace.sqlite`.

## Notes on data and credentials

- No API keys or credentials live in this repository. Deployment-only settings are documented in `.env.example` and are set through the deployment platform's environment variables.
- Personal contact fields are stripped from viewer responses and from the published seed; the public demo shows aggregate and company data and public channel statistics only.
- Every metric is a public estimate (public review platforms, YouTube public stats, traffic estimates) and is labelled as such in the UI.
- AI-assisted features (Leo chat, the daily summary, review judgement) are closed to visitors on the public demo and run only where a model key is configured server side.

Rules for AI agents working in this repository: see `AGENTS.md`.
