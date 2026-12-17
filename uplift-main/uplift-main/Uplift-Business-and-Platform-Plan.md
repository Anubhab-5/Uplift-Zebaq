# Uplift: Business Model and Platform Plan

*Multi-tenant gym management and fitness SaaS. Draft v1, 12 Dec 2026.*

---

## 1. The product in one line

One platform where a gym runs its members, memberships, payments, staff, products and fitness progress, with WhatsApp reminders that run on their own. It has two paid add-ons: **Social** (we edit and post their Instagram content) and **Marketplace** (they sell products to their members).

### Who uses it

| User | Main device | What they do |
|---|---|---|
| Gym owner | Desktop or tablet at the desk, phone when away | Set up the gym, plans, pricing, staff, reports, money, add-ons |
| Gym staff | Tablet or desktop at the front desk | Check-ins, new joins, renewals, collecting payments, trainer notes |
| Gym member | Phone | Membership status, paying dues, attendance, workout and progress, buying products |

---

## 2. Revenue model: recommended hybrid

**Don't pick only one of subscription, one-time or commission.** Each one fits a different part of the product:

| Part of the product | Model | Why |
|---|---|---|
| Core gym management | **Monthly or annual subscription (SaaS)** | Steady, predictable income. Your costs (servers, support, WhatsApp) come every month too, so the income should as well. |
| WhatsApp messaging | **Credits included in the plan, plus paid top-ups at a markup** | Meta charges per message. Passing that cost on with a margin keeps it from eating your profit. |
| Social (Instagram) | **Managed-service retainer, monthly** | This is real human work (editing). Price it like an agency service, because that's what it is. |
| Marketplace | **Commission on sales (take rate)** | Gyms only pay when they make money, so they sign up easily. Income grows with their sales. |
| Online fee collection | **Small fee on payments made through Uplift** | Grows with every gym. Payment gateways also run partner revenue-share programmes. |
| Setup, data import, white-label app | **One-time fee** | One-time payment fits *services*, not the core product. |

### Why not each model on its own

- **One-time payment only:** you get cash once but pay for servers, support and WhatsApp forever. Upgrades are hard to fund. It also lowers the company's value: investors and buyers value recurring revenue (MRR/ARR) at many times one-time sales.
- **Commission only (on membership fees):** Indian gyms take a lot of payments in cash or by direct UPI, so they skip the app and you earn nothing. Owners also dislike giving up a cut of their main income.
- **Subscription only:** works, but leaves money on the table from add-ons and from gyms that grow.

### Suggested pricing (India first, in INR; set a USD version for UAE, UK and US later)

**Core plans** (14-day free trial; annual billing = 2 months free)

| | **Starter** | **Growth** (push this one) | **Pro** |
|---|---|---|---|
| Price per month | ₹999 | ₹2,499 | ₹4,999 |
| Active members | up to 150 | up to 600 | Unlimited |
| Staff logins | 2 | 6 | Unlimited |
| Branches | 1 | 1 | Multi-branch (+₹1,499 per extra branch) |
| Memberships, plans, renewals, attendance | ✓ | ✓ | ✓ |
| Expenses, income and GST invoices (bookkeeping) | Basic | ✓ | ✓ plus exports for your CA |
| WhatsApp credits each month | 300 | 1,500 | 4,000 |
| Automated reminders (dues, birthdays, expiry, inactive members) | Dues and expiry only | All | All plus custom campaigns |
| Member app (attendance, payments, progress) | — | ✓ | ✓ |
| Workout plans, diet plans, body progress | — | ✓ | ✓ |
| Marketplace | — | ✓ (6% commission) | ✓ (3% commission) |
| Reports and analytics | Basic | Full | Full plus branch comparison |

**Add-ons and one-time fees**

| Item | Price | Type |
|---|---|---|
| Onboarding and data import (from Excel or another app) | ₹2,999 | One-time |
| Extra WhatsApp credits | Meta's cost + 30–50% markup, sold in packs | Usage |
| White-label member app (gym's own name and logo in the stores) | ₹24,999 setup + ₹1,999/mo | One-time + recurring |
| Biometric or QR access hardware integration | ₹4,999 setup | One-time |

**Social (Instagram managed service)**

| Package | What they get | Price per month |
|---|---|---|
| Social Lite | 8 edited reels, 8 posts, monthly calendar, scheduling | ₹7,999 |
| Social Plus | 15 reels, 12 posts, stories 3 times a week, captions and hashtags | ₹14,999 |
| Social Pro | 25 reels, daily stories, monthly shoot-planning call, simple report | ₹24,999 |

*Main cost is editor time. Using AI-assisted editing (auto-captions, templates, auto-cuts), one editor can handle about 15–20 gyms on Lite, which leaves roughly a 50–60% margin.*

**Marketplace**
- Commission: 6% on Growth, 3% on Pro (the lower rate is a reason to upgrade). Gateway fees are passed on at cost.
- Money goes **straight to the gym's account** through split payments (Razorpay Route or Cashfree Easy Split in India, Stripe Connect abroad). Uplift keeps only its commission. This keeps Uplift from holding customer money, which would otherwise need a payment-aggregator licence.

**Payment fees on membership dues (optional "Uplift Pay")**
- Members pay dues by UPI AutoPay, card or link inside the app. Add **~0.5% on top of the gateway cost**, or keep the gateway's partner revenue share.

### Example revenue at 100 gyms (monthly)

| Source | Assumption | MRR |
|---|---|---|
| Starter | 55 gyms × ₹999 | ₹54,945 |
| Growth | 35 gyms × ₹2,499 | ₹87,465 |
| Pro | 10 gyms × ₹4,999 | ₹49,990 |
| Social | 20 gyms × ₹10,000 average | ₹2,00,000 |
| Marketplace | 30 gyms × ₹40k GMV × ~5% | ₹60,000 |
| WhatsApp top-up margin | 100 × ₹150 | ₹15,000 |
| Uplift Pay | 40 gyms × ₹3L collected × 0.5% | ₹60,000 |
| **Total** | | **≈ ₹5.3 lakh / month (~₹64 lakh / year)** |

Two things to notice:
1. **Social earns the most per gym but costs the most to deliver** (people). It's your highest-margin *cash* line early on, but it doesn't scale like software.
2. **The core subscription is what keeps gyms from leaving.** Once their members, history and money run through Uplift, switching is painful. Everything else is sold on top of it.

### Go-to-market tips

- **Sell Social first, before it's fully built.** It can run by hand (WhatsApp plus Google Drive for raw content) from day one. It brings in cash and gym owners who will later move to the core product.
- **Annual plans with a discount** bring cash in early. Offer them hard during onboarding.
- **Avoid a free-forever plan.** If you need one for reach, cap it at 30 members and no WhatsApp automation.
- **Referral programme:** one month free for both gyms.
- Gym equipment dealers, supplement distributors and trainers who work at several gyms make good channel partners. Give them 15–20% recurring commission.

---

## 3. What each module needs (scope)

### 3.1 Core gym management ("bookkeeping")
- **Sign-up:** Google sign-in, email and password, or **phone OTP** (most Indian owners will use OTP).
- Gym profile with branches, timings, logo, GST details.
- **Members:** add, import or self-register by QR code; photo, ID, emergency contact, health notes.
- **Plans and memberships:** monthly, quarterly or annual plans, personal-training packs, freeze or pause, transfer, upgrade, discounts.
- **Payments:** cash, UPI or card entered by hand, plus online payments; partial payments, dues, receipts, GST invoices.
- **Bookkeeping:** income, expenses (rent, salaries, equipment), profit and loss by month, export for the accountant.
- **Attendance:** QR check-in at the desk, member app check-in, optional biometric integration.
- **Staff:** roles and permissions (owner, manager, front desk, trainer), trainers assigned to members.
- **Fitness:** workout plans, diet plans, body measurements, progress photos, goals.
- **Automated WhatsApp:** welcome message, payment receipt, renewal due (7 days, 3 days and 1 day before), expired, missed 7 days, birthday, festival offers, payment links.

### 3.2 WhatsApp setup (important)
- Use the **official WhatsApp Business Platform (Cloud API)**. Don't use QR-scan "WhatsApp Web" tools: Meta bans those numbers and the gym loses its number.
- Two options per gym:
  1. **Shared Uplift number** (fast to start; messages say "Iron Gym via Uplift"), or
  2. **Gym's own number** connected through Meta's **Embedded Signup** (better brand; Pro plans).
- Message templates need Meta approval, so get a standard set approved early.
- Meta charges per message by category (utility, marketing, authentication). Check the current India rates when you price credits.

### 3.3 Social (Instagram)
- Gym connects Instagram (needs a **Business or Creator account**) through Meta's Instagram API. Uplift's Meta app needs **App Review** for publishing permissions, so start this early: it takes weeks.
- Gym uploads raw clips from the app → Uplift editor queue → edited draft → **gym approves in the app** → scheduled → posted automatically.
- Content calendar, approval history, a simple insights view (reach, followers).
- Internal "editor panel" for your team: queue, deadlines, gym brand kits.

### 3.4 Marketplace
- Each gym gets its own storefront page (inside the member app and as a web link).
- Products (supplements, merchandise, PT packs, diet plans) with stock, variants and photos.
- Members buy in the app → pay through split payment → pick up at the gym or get delivery.
- Orders, stock and sales reports for the gym; Uplift commission handled automatically.
- Later: a central catalogue where brands supply products to many gyms. That's a second revenue line with wholesale margin.

---

## 4. Platform: React Native for every device

**Yes, the whole product can be built in React Native.** Using **Expo + React Native Web**, one TypeScript codebase builds:

| Device | What the codebase produces |
|---|---|
| Android and iPhone | Native apps in the Play Store and App Store |
| Android tablets and iPad | The same apps, with a tablet layout: side menu, two-column screens, front-desk check-in mode |
| Desktop | A web app in the browser from the same code, installable as a desktop app (PWA) |

**One codebase, two store apps.** Build both from the same code:
- **"Uplift for Gyms"** for owners and staff, with screens set by role (owner, manager, front desk, trainer).
- **"Uplift"** for members. Members never see owner screens, which keeps them less confused and makes App Store review simpler.

Both run on the same backend, and fixes reach both.

### Stack

| Layer | Choice | Why |
|---|---|---|
| App (all devices) | **Expo (React Native) + Expo Router + React Native Web**, TypeScript, NativeWind styling | One codebase for phone, tablet and desktop |
| Updates | **EAS Update** (over-the-air) | Push fixes and small features without waiting for store review |
| Builds | **EAS Build** | Store builds, plus gym-branded apps from the same code (a paid add-on) |
| Offline mode | Local SQLite database with sync | Front-desk check-ins and cash entries keep working when the internet drops, then sync back |
| Backend API | **NestJS (TypeScript) + PostgreSQL + Redis** | With React Native, NestJS means one language across the whole product and shared types between app and server. Laravel still works, but NestJS fits better now. |
| Automation engine | **BullMQ queues + scheduler** (on Redis) | Runs every reminder, charge, post and report automatically (see section 5) |
| Push notifications | Expo Notifications (Firebase Cloud Messaging and Apple Push) | Free and reliable |
| Sign-in | Google, **Sign in with Apple**, email, phone OTP (+91 and +971) | Apple usually requires its own sign-in when an iOS app offers Google sign-in |
| Payments: India | Razorpay: UPI AutoPay, cards, Route split payments | Automatic monthly charges for dues |
| Payments: UAE | Stripe or Network International/Telr (cards, Apple Pay, Google Pay), Tabby/Tamara pay-later | Card-on-file auto-charge. Pay-later helps sell annual plans. |
| Messaging | WhatsApp Cloud API (official) | No ban risk |
| Media | Cloudflare R2 or AWS S3 + CDN | Raw videos, edited reels, progress photos |
| Hosting | AWS (Mumbai region first; add the UAE region if chains ask for in-country data) or a VPS to start | Needs always-running workers for the automations |

### App Store payment rules
- Gym memberships and marketplace products are **physical services and goods**, so they can use your own payment gateway. Apple and Google in-app purchase (and its 15–30% fee) isn't required for them.
- Have gyms pay **Uplift's own subscription** on the web or a payment link, not inside the iOS app. That keeps you clear of in-app purchase rules.

---

## 5. Fully automated: how the app runs on its own

**Rule:** staff shouldn't have to remember anything. Every repeating task is triggered by the server on a schedule or an event. Each gym can switch each automation on or off and edit the message wording. Every message and charge is logged.

| Trigger | What happens automatically |
|---|---|
| New member added (by staff, QR self-signup or lead form) | Welcome on WhatsApp, member app invite, invoice, trainer assigned |
| Dues coming up (7, 3, 1 days before) | WhatsApp and push reminder with a payment link |
| Due date | **Auto-charge** (UPI AutoPay in India, saved card in UAE) → receipt sent → membership extended |
| Payment fails | Retries over 3 days, reminds the member, alerts the owner |
| Membership expires | Status set to inactive, check-in QR blocked, win-back messages on days 3, 15 and 30 |
| Member absent 7 or 14 days | "We miss you" message, then an alert to their trainer |
| Birthday or join anniversary | Greeting with an offer |
| Every night at 9 PM | **Owner summary on WhatsApp:** money collected, check-ins, dues pending, new joins |
| 1st of the month | Profit and loss, GST or VAT invoice pack emailed to the accountant |
| Enquiry from Instagram, WhatsApp or website | Instant auto-reply, trial booking link, follow-up sequence |
| Marketplace order or low stock | Gym notified, member receipt, restock alert |
| Social calendar | Posts go out at the scheduled time. If a gym hasn't uploaded content, it gets a reminder. Monthly reach report. |
| **Uplift billing the gym** | Subscription auto-renews, reminders on failed payment, account limited after the grace period, unlocked again on payment |
| Gym signs up | Self-serve: sign-up, guided setup, Excel import. No sales call needed. |
| Help | In-app AI assistant answers "how do I…" questions for owners and staff |

### Where full automation stops
- **Social editing:** AI can auto-cut clips, add captions, add music and apply brand templates, which works for most simple reels. Offer two levels:
  - **Social Auto:** fully AI-edited, so fully automated and cheaper (about ₹3,999 / AED 499 per month).
  - **Social Lite, Plus and Pro:** a human editor checks and improves each post (the existing prices).
- **Cash payments:** staff still mark cash as received. Everything after that is automatic.
- **One-time setup:** Meta approval of WhatsApp templates and Instagram app review happen once, before launch.

---

## 6. UAE market

### What changes for UAE

| Area | India | UAE |
|---|---|---|
| Currency | INR | AED |
| Tax | GST invoices | **5% VAT** tax invoices with the gym's tax registration number (TRN). UAE is rolling out mandatory e-invoicing, so build the invoice module to support it (check the current deadlines). |
| Payments | UPI AutoPay, cards | Cards on file, Apple Pay and Google Pay, **Tabby/Tamara pay-later** for annual plans. No UPI. |
| Language | English (Hindi later) | **English + Arabic with right-to-left layout.** React Native supports right-to-left; set up translations from day one. |
| WhatsApp cost | India per-message rates | Higher per-message rates, so price credit packs per country |
| Gym types | Mostly general gyms | More boutique studios: **class and slot booking** matters, plus ladies-only hours and timings |
| Privacy | DPDP Act | UAE PDPL: consent, privacy policy, option to keep data in the UAE for large chains |
| Your company | Indian entity | Local payment gateways and VAT registration usually need a **UAE company (free-zone licence)**. Check with an accountant before launch. |

### UAE pricing (AED per month; annual = 2 months free)

| | Starter | Growth | Pro |
|---|---|---|---|
| Core plan | AED 199 | AED 449 | AED 899 |
| Extra branch | — | — | AED 249 |

| Add-on | Price |
|---|---|
| Social Auto (AI edited) | AED 499/mo |
| Social Lite / Plus / Pro | AED 1,500 / 2,750 / 4,500 per month |
| Onboarding and data import | AED 499 one-time |
| Gym-branded app | AED 3,500 setup + AED 299/mo |
| Marketplace commission | Same as India (6% / 3%) |

UAE gyms spend more per month, so **50 UAE gyms can bring in about as much as 150–200 Indian gyms.** Test these prices with real owners in Dubai and Sharjah before locking them.

---

## 7. Build roadmap

| Phase | Weeks (approx.) | What ships |
|---|---|---|
| **0. Groundwork** | 1–3 | Meta business verification, WhatsApp templates (English + Arabic), Instagram App Review, Razorpay + UAE gateway, decide on UAE company |
| **0.5 Social as a service** | From week 1 | Sell Social in both markets, run by hand until the in-app version is ready |
| **1. Core app MVP** (phone, tablet and web from one codebase) | 3–14 | Sign-up, gym setup, members, plans, QR attendance, cash and manual payments, **automation engine v1** (reminders, nightly owner summary, expiry handling), bookkeeping, INR + AED, GST + VAT, English + Arabic |
| **2. Auto-payments + member app** | 15–22 | UPI AutoPay, card-on-file, Tabby, member app, workouts, progress, class booking, offline front-desk mode |
| **3. Social in the app + AI editing** | 20–28 | Upload, AI edit, approve, auto-post, Social Auto tier |
| **4. Marketplace** | 26–34 | Storefronts, products, orders, split payments |
| **5. Scale** | 34+ | Multi-branch, gym-branded apps, access-control hardware, UK and US |

---

## 8. Decisions to make next

1. **Backend:** NestJS (recommended now that the apps are React Native) or Laravel?
2. **Apps:** two store apps from one codebase ("Uplift for Gyms" + "Uplift" for members), as recommended?
3. **UAE company:** set up a free-zone entity for payments and VAT, or start through a partner?
4. **WhatsApp:** one shared Uplift number at launch, or each gym's own number?
5. **Social:** add the fully automated "Social Auto" tier?
6. **Pricing check:** 10–15 owner calls in India and 10 in UAE before launch.

---

## 9. What automation and AI cost us

*Approximate figures, Dec 2026. Meta and the other providers change their rates, so check the current rate cards before you fix prices. ₹88 ≈ $1, AED 3.67 = $1.*

### 9.1 WhatsApp automation

**The software has no fee.** Use Meta's **WhatsApp Cloud API directly**: Meta charges no platform fee, only per message.

Third-party WhatsApp providers (Interakt, AiSensy, Wati and similar) add ₹2,500–3,500 a month per number plus a markup. Avoid them, because Uplift *is* the automation layer.

**Meta charges per message, by type** (approximate):

| Message type | Example | India | UAE |
|---|---|---|---|
| Utility | Payment reminder, receipt, expiry notice, owner summary | ~₹0.12 | ~$0.016 (AED 0.06) |
| Marketing | Birthday offer, festival offer, win-back | ~₹0.78 | ~$0.038 (AED 0.14) |
| Authentication | Sign-in OTP | ~₹0.12 | ~$0.016 |
| Replies to a member who messaged first (within 24 h) | Answering "what are the timings?" | **Free** | **Free** |

**Example: one gym with 300 members, per month**

| | India | UAE |
|---|---|---|
| 1,200 utility messages (reminders, receipts, expiry) | ₹140 | AED 70 |
| 600 marketing messages (birthdays, offers, win-back) | ₹470 | AED 85 |
| 30 nightly owner summaries | ₹4 | AED 2 |
| **Total** | **≈ ₹600** | **≈ AED 155** |

**Pricing rule:** include WhatsApp credits as a **money value**, not a message count, because a marketing message costs about 7 utility messages.
- Suggested India credits: Starter ₹150, Growth ₹500, Pro ₹1,200.
- Suggested UAE credits: AED 40, 120, 300.
- Extra use is bought as top-ups at **cost + 30–50%**.

**Sign-in OTP:** send it on WhatsApp instead of SMS. It's cheaper in UAE, where SMS is about $0.05 or more each. India SMS is about ₹0.20–0.25, so keep it as a backup there.

### 9.2 AI for Social (automated reel editing)

The AI pipeline for one reel:

| Step | Tool | Cost per reel |
|---|---|---|
| 1. Speech to text (for captions) | Whisper, self-hosted (free) or a speech-to-text API (~$0.006 per minute) | ₹0–1 |
| 2. AI watches the clips and picks the best cuts, hook, order and text overlays | Claude Sonnet 5.5 with images ($2 / $10 per million tokens): ~20 frames + transcript ≈ 25k tokens in, 2k out | **≈ ₹6** |
| 3. Caption, hashtags, posting time | Claude Haiku 5.5 ($0.10 / $0.50 per million tokens) | < ₹0.10 |
| 4. Render the final reel (cuts, captions, brand template, music) | FFmpeg + HTML templates on our own server (the same approach as the GTA reels pipeline) | ₹1–2 of server time |
| 5. Storage of raw and edited video | Cloudflare R2 (no download fees) | < ₹1 |
| **Total per reel** | | **≈ ₹8–10** |

**Per gym on Social Auto** (12 reels a month): about **₹100–150 of AI cost**, against a price of ₹3,999. Margin is above 95%.

**Hidden costs to plan for:**
- **Music:** reels posted through the API **can't use Instagram's in-app music library**. Bake royalty-free music into the video instead, with a commercial music licence at roughly ₹2,000–4,000 a month (flat, covers all gyms).
- **Paid rendering APIs** (Shotstack, Creatomate) cost about ₹20–40 per reel. Use them only if you don't want to run your own render server.
- **Human-checked tiers** (Lite, Plus, Pro): an India editor costs ₹20–35k a month. With AI doing the first cut, one editor can handle about 15–20 gyms.

### 9.3 Other AI

| Use | Model | Approx. cost |
|---|---|---|
| In-app help assistant for owners and staff | Claude Haiku 5.5 | ~₹0.05 per question, so ₹50 for 1,000 questions |
| Workout and diet plan drafts for trainers | Claude Sonnet 5.5 | ~₹1–2 per plan |
| Owner insights ("why are renewals down this month?") | Claude Sonnet 5.5 | ~₹2–4 per monthly report |

AI cost is small next to WhatsApp and people costs. Put AI spend limits per gym in the code so a bug can't run up a bill.

### 9.4 Fixed monthly running costs

| Item | Launch (0–50 gyms) | 100–300 gyms |
|---|---|---|
| App servers + background workers | $40–100 | $150–300 |
| PostgreSQL + Redis (managed) | $30–60 | $80–150 |
| Video and photo storage (R2) | $5–20 | $30–80 |
| Expo EAS (builds and over-the-air updates) | $0–99 | $99–199 |
| Email sending, error monitoring, uptime checks | $0–40 | $50–100 |
| Domain, Google Workspace | ~$20 | ~$40 |
| **Total** | **≈ $100–340 (₹9k–30k)** | **≈ $450–870 (₹40k–77k)** |

One-time costs: Apple developer account $99 a year, Google Play $25 once, Meta business verification (free), UAE company licence if needed (check with an accountant).

**Passed on, not our cost:**
- **Payment gateway fees:** Razorpay ~2% on cards (UPI usually lower), UAE card gateways roughly 2.5–3%. The gym or member pays these.
- **WhatsApp beyond the included credits:** covered by top-ups.

### 9.5 Cost against revenue at 100 gyms (India example)

| | Per month |
|---|---|
| Revenue (from section 2) | ≈ ₹5.3 lakh |
| Servers and tools | ≈ ₹50k |
| WhatsApp included in plans | ≈ ₹40k |
| AI (Social Auto + assistant) | ≈ ₹5k |
| Social editors (2) | ≈ ₹60k |
| Support person (1) | ≈ ₹25k |
| **Running cost** | **≈ ₹1.8 lakh** |
| **Gross margin** | **≈ 65%** (before development salaries and marketing) |

### 9.6 Build cost (one-time, rough)

| Team option | Time | Approx. cost (India rates) |
|---|---|---|
| 2 React Native/TypeScript devs + 1 backend dev + part-time designer and QA | ~8 months to marketplace | ₹25–40 lakh |
| Lean: 2 devs working with AI coding tools (Claude Code), part-time designer | ~8–10 months | ₹12–20 lakh |
