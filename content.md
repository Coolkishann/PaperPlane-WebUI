Ran list project files
Analyzed package.json:L1-32
Ran list root and src files
Analyzed schema.prisma:L1-51
Analyzing README.md
Analyzed next.config.js:L1-3
Analyzed autoSend.ts:L1
Analyzed blacklist.ts:L1-8
Analyzed companyContext.ts:L1-45
Analyzed email.ts:L1-54
Analyzed gemini.ts:L1-3
Analyzed generateEmail.ts:L1-115
Analyzed status.ts:L1-25
Analyzed verifyEmail.ts:L1-27
Analyzed route.ts:L1-94
Analyzed route.ts:L1-110
Analyzed route.ts:L1-61
Analyzed route.ts:L1-14
Analyzed route.ts:L1-85
Analyzed route.ts:L1-89
Analyzed route.ts:L1-155
Analyzed route.ts:L1-76
Analyzed route.ts:L1-32
Analyzed route.ts:L1-48
Analyzed route.ts:L1-70
Analyzed layout.tsx:L1-52
Analyzed page.tsx:L1-188
Analyzed page.tsx:L1-48
Analyzed page.tsx:L1-95
Analyzed page.tsx:L1-227
Analyzed AutoSendPanel.tsx:L1-145
Analyzed CompanyFilters.tsx:L1-41
Analyzed CompanyModal.tsx:L1-118
Analyzed CompanyTable.tsx:L1-149
Analyzed EmailComposeModal.tsx:L1-272
Analyzed QueueTable.tsx:L1-80
Analyzed StatsBar.tsx:L1-42
Analyzed globals.css:L1-100
Analyzed tsconfig.json:L1-20
Analyzed tailwind.config.ts:L1-12
Analyzed prisma.ts:L1-9
Analyzed Toast.tsx:L1-22
Analyzed icon.svg:L1-7

This project is **Paperplane** (`job-hunter` v0.1.0), a full-stack job application tracker and automated cold-email outreach app built with Next.js, PostgreSQL/Prisma, Google Gemini, and Nodemailer.

---

### 1. Tech Stack & Project Specs

| Category | Details | Source |
| :--- | :--- | :--- |
| **Framework** | Next.js `14.2.18` (App Router), React `18`, TypeScript `5` | [package.json](file:///c:/Workspace/job-hunter/package.json) |
| **Database & ORM** | PostgreSQL with Prisma `5.22.0` | [schema.prisma](file:///c:/Workspace/job-hunter/prisma/schema.prisma) |
| **AI Generation** | `@google/generative-ai` (`0.24.1`) using `gemini-3.5-flash-lite` | [gemini.ts](file:///c:/Workspace/job-hunter/src/lib/gemini.ts) |
| **Email Transport** | `nodemailer` (`6.9.16`) via SMTP (plain-text only + PDF attachment) | [email.ts](file:///c:/Workspace/job-hunter/src/lib/email.ts) |
| **Styling** | Custom CSS variable design system (warm paper light mode + auto `prefers-color-scheme: dark`), Tailwind CSS `3.4.1`, `Plus Jakarta Sans` & `JetBrains Mono` fonts | [globals.css](file:///c:/Workspace/job-hunter/src/app/globals.css), [layout.tsx](file:///c:/Workspace/job-hunter/src/app/layout.tsx) |
| **Deployment** | Vercel-ready (`maxDuration` set to `60` on send/ingest routes, `300` on auto-send; `.vercel/` config present) | [auto-send/route.ts](file:///c:/Workspace/job-hunter/src/app/api/queue/auto-send/route.ts#L9) |

---

### 2. Database Schema

Defined in [schema.prisma](file:///c:/Workspace/job-hunter/prisma/schema.prisma):

1. **`Company`**:
   - `id` (UUID string), `name`, `area` (required), `website?`, `address?`, `email?`, `hrEmail?`, `phone?`, `type?`, `size?`, `notes?`, `jobPostingUrl?`
   - `status` (default `"not_applied"` — UI supports `not_applied`, `applied`, `replied`, `rejected`)
   - `source` (default `"chatgpt"` — manual UI creates set `"manual"`; scraper ingest sets `"naukri"`, `"indeed"`, `"linkedin"`, or `"scraper"`)
   - `createdAt`, `updatedAt`, relation `emailQueues` (`EmailQueue[]`)
2. **`EmailQueue`**:
   - `id` (cuid), `companyId` (cascade delete on `Company`), `toEmail`, `subject`, `body`
   - `status` (default `"pending"` — `pending`, `sending`, `sent`, `failed`)
   - `scheduledAt?`, `sentAt?`, `error?`, `createdAt`
3. **`EmailTemplate`**:
   - `id` (cuid), `name`, `subject`, `body`, `createdAt`, `updatedAt`

---

### 3. Core Features

#### A. Companies Dashboard (`/`)
Implemented in [page.tsx](file:///c:/Workspace/job-hunter/src/app/page.tsx), [StatsBar.tsx](file:///c:/Workspace/job-hunter/src/components/StatsBar.tsx), [CompanyFilters.tsx](file:///c:/Workspace/job-hunter/src/components/CompanyFilters.tsx), [CompanyTable.tsx](file:///c:/Workspace/job-hunter/src/components/CompanyTable.tsx), and [CompanyModal.tsx](file:///c:/Workspace/job-hunter/src/components/CompanyModal.tsx):
- **Live Stats Bar**: Total companies (plus `+N new today` broken down by `scraper` vs `ChatGPT`), **Ready to send** (`not_applied` with an email), **Applied** (with progress bar), and **Sent this week** (plus sent today count).
- **Filtering & Search**: Client-side search across `name`, `area`, `hrEmail`, `email`, `notes`, and source label, plus filter tabs: `All`, `Ready to send`, `New today`, `Not applied`, `Applied`, `Scraper`, and `ChatGPT`.
- **Company CRUD Modal**: Add/edit companies with Mumbai area `<datalist>` presets (e.g., Mira Road through Churchgate/Fort), type presets (`startup`, `product`, `service`, `MNC`, `agency`), status, links, emails, and research notes.
- **Row Actions**:
  - **Send / Resend**: If `hrEmail` or `email` exists, confirms and triggers immediate AI generation (or reuses a pending queue draft) + MX check + SMTP send via `POST /api/companies/[id]/send`.
  - **Apply**: If no email exists but `jobPostingUrl` is present, renders an external link button to the job posting.
  - **Edit / Delete**: Updates or deletes the company (cascading its queue rows).

#### B. Context-Aware AI Email Generator
Implemented in [companyContext.ts](file:///c:/Workspace/job-hunter/src/lib/companyContext.ts) and [generateEmail.ts](file:///c:/Workspace/job-hunter/src/lib/generateEmail.ts):
- **Live Page Scraping**: Fetches the company's `website` (up to 700 chars + title/meta description) and `jobPostingUrl` (up to 2,000 chars + title/meta description) with a 6-second timeout and 400 KB HTML limit, stripping `<script>`, `<style>`, `<nav>`, `<header>`, and `<footer>`.
- **Prompt Rules**: Uses hardcoded developer profile facts (Full-Stack Associate Developer, 1+ year experience, React/Next.js/Node/TS/MongoDB/Postgres/Redis/BullMQ/AWS/Docker/CI-CD, 1-month notice period) and enforces:
  - Target roles: Full-Stack / Frontend / Backend / MERN / React / Node.js / JavaScript (redirects non-JS roles like QA/ML/DevOps back to Full-Stack/React/Node).
  - Under 130 words before signature, 3 paragraphs, opens with `"Hi,"`, no flattery/buzzwords, no links in body, exact signature block from `SENDER_*` env vars.
- **Post-Processing**: Replaces stray bracketed placeholders, fixes UTF-8 mojibake, strips em/en dashes (`—`, `–`), and guarantees a resume-attachment sentence appears before the sign-off.

#### C. Email Delivery, Verification & Safety Guardrails
Implemented in [email.ts](file:///c:/Workspace/job-hunter/src/lib/email.ts), [verifyEmail.ts](file:///c:/Workspace/job-hunter/src/lib/verifyEmail.ts), and [blacklist.ts](file:///c:/Workspace/job-hunter/src/lib/blacklist.ts):
- **MX Record Check**: `verifyEmailDomain()` validates email syntax and resolves DNS MX records (`dns.resolveMx`) before sending; blocks invalid/non-existent domains (`ENOTFOUND`, `ENODATA`, `ESERVFAIL`) while letting transient DNS timeouts pass.
- **Company Blacklist**: `BLACKLISTED = ["shvx"]` blocks matching company names, emails, or websites across job ingestion, queue creation, auto-send, and `sendEmail()` itself.
- **Plain-Text SMTP + Resume Attachment**: Sends plain-text (`text: body`, no HTML to reduce spam risk) via Nodemailer and attaches `Aditya_Maurya_Resume.pdf` from `RESUME_PATH` (supports either a local file path or an `http`/`https` URL).

#### D. Email Queue & Real-Time Auto-Send (`/queue`)
Implemented in [queue/page.tsx](file:///c:/Workspace/job-hunter/src/app/queue/page.tsx), [AutoSendPanel.tsx](file:///c:/Workspace/job-hunter/src/components/AutoSendPanel.tsx), [QueueTable.tsx](file:///c:/Workspace/job-hunter/src/components/QueueTable.tsx), and [auto-send/route.ts](file:///c:/Workspace/job-hunter/src/app/api/queue/auto-send/route.ts):
- **Two-Phase SSE Streaming (`POST /api/queue/auto-send`)**:
  1. **Phase 1 (Auto-Queue)**: Queries all `not_applied` companies with `hrEmail` or `email`, skips blacklisted or already-pending companies, generates personalized emails via Gemini, and inserts `pending` rows into `EmailQueue`.
  2. **Phase 2 (Send Loop)**: Processes `pending` rows oldest-first, verifies MX records, sends via SMTP, updates queue status (`sent`/`failed`) and company status (`applied`), and waits **30 seconds (`GAP = 30`)** between sends (invalid-email failures skip the wait).
- **Live UI**: Streams Server-Sent Events (`info`, `sending`, `sent`, `failed`, `waiting`, `tick`, `done`, `stopped`) to show live Sent/Failed/Left counters, progress bar, 30s countdown timer, and a rolling 30-item log. Pressing **Stop** sends `DELETE /api/queue/auto-send`.

#### E. Sent History (`/history`)
Implemented in [history/page.tsx](file:///c:/Workspace/job-hunter/src/app/history/page.tsx):
- Lists all `sent` queue items sorted newest-first, with expandable rows/cards to inspect the full email body sent to each company.

#### F. Automated Job Scraper Ingestion (`/api/ingest/jobs`)
Implemented in [ingest/jobs/route.ts](file:///c:/Workspace/job-hunter/src/app/api/ingest/jobs/route.ts):
- Accepts `{ jobs: IncomingJob[] }` authenticated with `Authorization: Bearer <INGEST_SECRET>` (supports `?dry=1` dry-run mode).
- Normalizes company names (stripping suffixes like `Pvt`, `Ltd`, `LLP`, `Technologies`, `Solutions`, `India`, etc.) to deduplicate against existing rows.
- Filters out generic emails (`info@`, `sales@`, `noreply@`, etc.) and job-board domains (`linkedin.com`, `naukri.com`, `indeed.`, `glassdoor.`, `foundit.`, `shine.com`) when extracting `website`.
- Updates existing `not_applied` companies with newly discovered `jobPostingUrl`, `hrEmail`, or `website`, or creates new company records with compiled `notes`.

#### G. Secondary / Unlinked Features Present in the Codebase
These exist in the repo and work at their endpoints/routes, though they are not linked in the main navigation bar (`NAV` in [layout.tsx](file:///c:/Workspace/job-hunter/src/app/layout.tsx)):
- **Templates Manager (`/templates`)**: [templates/page.tsx](file:///c:/Workspace/job-hunter/src/app/templates/page.tsx) manages reusable `EmailTemplate` records via `/api/templates` and `/api/templates/[id]`.
- **Manual Compose Modal**: [EmailComposeModal.tsx](file:///c:/Workspace/job-hunter/src/components/EmailComposeModal.tsx) supports picking a template (replacing `{{company}}` and `{{area}}`), calling `/api/generate-template`, and queueing via `POST /api/queue`.
- **Single-Step Queue Processor**: `POST /api/queue/send-next` sends the oldest `pending` item without running MX verification.

---

### 4. API Endpoints Summary

| Endpoint | Methods | Purpose |
| :--- | :--- | :--- |
| `/api/companies` | `GET`, `POST` | List companies (optional `area`, `status`, `search` query params) / Create manual company |
| `/api/companies/[id]` | `GET`, `PUT`, `DELETE` | Fetch company + queues / Update fields / Delete company |
| `/api/companies/[id]/send` | `POST` | Generate (or reuse pending draft), verify MX, send email immediately, mark `applied` |
| `/api/queue` | `GET`, `POST` | List queue items (`status`, `companyId`) / Manually enqueue an email (`403` if blacklisted, `409` if already pending) |
| `/api/queue/[id]` | `DELETE` | Delete a queue item |
| `/api/queue/auto-send` | `POST`, `DELETE` | `POST`: SSE stream to auto-queue & send with 30s delay; `DELETE`: stop active loop |
| `/api/queue/send-next` | `POST` | Send the single oldest `pending` queue item |
| `/api/generate-template` | `POST` | Return AI-generated `{ subject, body }` for `{ company }` |
| `/api/templates` | `GET`, `POST` | List / create email templates |
| `/api/templates/[id]` | `PUT`, `DELETE` | Update / delete email template |
| `/api/ingest/jobs` | `POST` | Bearer-protected bulk job ingestion (`?dry=1` supported) |

---

### 5. Environment Variables & Usage

#### Required & Optional Environment Variables
Based on references across [schema.prisma](file:///c:/Workspace/job-hunter/prisma/schema.prisma), [gemini.ts](file:///c:/Workspace/job-hunter/src/lib/gemini.ts), [email.ts](file:///c:/Workspace/job-hunter/src/lib/email.ts), [generateEmail.ts](file:///c:/Workspace/job-hunter/src/lib/generateEmail.ts), and [ingest/jobs/route.ts](file:///c:/Workspace/job-hunter/src/app/api/ingest/jobs/route.ts):

- **Database**: `DATABASE_URL` (PostgreSQL connection string)
- **AI**: `GEMINI_API_KEY`
- **SMTP / Resume**: `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_SECURE` (`"true"` or `"false"`), `EMAIL_USER`, `EMAIL_PASS`, `EMAIL_FROM`, `RESUME_PATH` (local file path or HTTP/HTTPS URL to PDF)
- **Ingestion Auth**: `INGEST_SECRET`
- **Sender Profile Overrides** (optional, default to Aditya Maurya's details in `generateEmail.ts` / `email.ts`): `SENDER_NAME`, `SENDER_PHONE`, `SENDER_LINKEDIN`, `SENDER_PORTFOLIO`

#### Commands & Workflow
1. **Sync DB & Generate Prisma Client**:
   ```powershell
   npm run db:push
   npm run db:generate
   ```
2. **Run Development / Production Server**:
   ```powershell
   npm run dev     # http://localhost:3000
   npm run build   # runs prisma generate && next build
   npm run start
   ```
   (`npm run db:studio` opens Prisma Studio.)
3. **Typical Usage Flow**:
   - Add companies manually on `/` or push scraped jobs to `POST /api/ingest/jobs`.
   - Click **Send** on an individual company row for one-off outreach, or go to `/queue` and click **Start sending** to auto-generate and drip-send all `Ready to send` companies 30 seconds apart.
   - Review all sent applications and email bodies in `/history`.

---

### 6. Notable Caveats in the Current Codebase
- **In-memory stop state**: `autoSendState` in [autoSend.ts](file:///c:/Workspace/job-hunter/src/lib/autoSend.ts) is a process-local object (`{ active: false }`), so `DELETE /api/queue/auto-send` assumes single-instance execution, and Vercel serverless runs are capped at 300s (`maxDuration = 300`).
- **Hardcoded developer persona**: [generateEmail.ts](file:///c:/Workspace/job-hunter/src/lib/generateEmail.ts) hardcodes the resume skills/experience bullets and default `SENDER` info, and [email.ts](file:///c:/Workspace/job-hunter/src/lib/email.ts) hardcodes the attachment filename `Aditya_Maurya_Resume.pdf`.
- **Mixed UI themes on unlinked pages**: `/templates` and `EmailComposeModal.tsx` still use older dark Tailwind utility classes (`bg-slate-800`), whereas `/`, `/queue`, and `/history` use the custom CSS variables in `globals.css`.