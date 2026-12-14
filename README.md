# Miguel Delgadillo — AI Workflow Systems Portfolio

Professional portfolio for practical AI workflow systems, field-sales operations, automation, dashboard design, and LLM orchestration work.

## Positioning

AI Workflow Systems Builder | Multi-Agent Orchestration | Automation & LLM Integrations | OpenClaw | Hermes | n8n

This portfolio focuses on practical AI operations and workflow systems. It does not position Miguel as an ML researcher or AI scientist.

## Featured Case Study

### Solar Field Sales Intelligence Tracker

An independent mobile-first field-sales tracking app built to improve a retail solar sales workflow.

The case study demonstrates:

- Field-sales operations
- CRM thinking
- Workflow automation mindset
- Dashboard design
- Structured data collection
- Performance analytics
- Future AI coaching and lead-scoring potential

## Site Pages

- Home
- Projects
- Solar Field Sales Intelligence Tracker case study
- Architecture
- Resume
- Contact

## Tech Stack

- Next.js
- TypeScript
- Tailwind CSS
- Vercel
- GitHub

## Local Development

```bash
npm install
npm run dev
```

Open:

```text
http://localhost:3000
```

## Verify before opening a pull request

Run `npm ci` and then `npm run verify` with Node.js 24. This runs lint, a tracker
smoke test with synthetic data in a temporary directory, and a production build.
Pull requests targeting `main` run the same checks without deploying.

## Public-safe demo assets

Demo screenshots are stored under:

```text
public/screenshots/solar-tracker/
```

Current screenshot set:

1. Daily summary dashboard
2. Goal progress and key metrics
3. Customer engagement entry screen
4. Customer status / engagement timeline
5. Stats graph / weekly averages
6. Objection and sentiment categories

Privacy rule: do not publish:

- Real customer names
- Phone numbers
- Addresses
- Private notes about people
- Account credentials
- Private repo/deployment URLs

Use demo data whenever possible. The live case study currently uses public-safe demo SVGs, not customer screenshots.

## CLI Prototype

This repo includes a small local CLI prototype for the Solar Field Sales Intelligence Tracker case study.

```bash
npm run tracker -- seed
npm run tracker -- summary --all
npm run tracker -- export --out exports/solar-tracker-demo.csv
```

See `cli/README.md` for commands and privacy notes. Use demo data only.

## LinkedIn Drafting CLI

This repo includes a local CLI for generating LinkedIn profile and job-search copy. It does not post externally.

```bash
npm run linkedin -- headline
npm run linkedin -- all
```

Generated drafts are written to `exports/linkedin/`.


## Application Package

Primary links for recruiters and applications:

- Portfolio: https://miguel-ai-portfolio.vercel.app
- Resume PDF: https://miguel-ai-portfolio.vercel.app/resume.pdf
- Flagship case study: https://miguel-ai-portfolio.vercel.app/projects/solar-field-sales-intelligence-tracker
- Architecture page: https://miguel-ai-portfolio.vercel.app/architecture
- GitHub repo: https://github.com/SocialMediaPractices/miguel-ai-portfolio

Best-fit role titles:

- AI Implementation Specialist
- AI Automation Specialist
- Workflow Automation Specialist
- Sales Operations Analyst / Coordinator with AI tooling
- RevOps / CRM Automation Associate
- AI Operations Assistant / Coordinator
- LLM Integrations / Internal Tools Assistant

## Deployment

Deploy with Vercel by importing this GitHub repo and using the default Next.js settings.

## Notes

Private keys, credentials, and personal customer data are excluded from this repository.
