# Vasantha Advanced Systems — Brand Guidelines
Version 1.0 | Prepared for Website Redesign

---

## 1. Brand Identity

**Company:** Vasantha Advanced Systems Private Limited
**Founded:** 1995
**Headquarters:** 159/2, Ondipudur, Coimbatore – 641016, Tamil Nadu, India
**Industry:** Electronics Manufacturing Services (EMS)
**Certifications:** ISO 9001:2015, IATF 16949:2016, NSIC, SSI

**One-line positioning:**
India's trusted EMS partner — 30 years of precision electronics manufacturing for automotive, aerospace, medical, and defence industries.

---

## 2. Brand Voice

**Tone:** Credible, precise, competent. Never promotional or hyperbolic.
**Audience:** OEMs, R&D teams, sourcing leaders, procurement heads at national and international companies.
**Voice attributes:**
- Engineering-first — lead with capability, not marketing language
- Specific — named certifications, named verticals, named processes
- Confident but not boastful — proven by 30 years, not claimed
- Enterprise-ready — assumes a sophisticated B2B buyer

**Forbidden language:**
- "Best-in-class", "world-class" (unless attributed to a specific certification)
- "Solutions" as a standalone noun without a qualifier
- Exclamation marks in body copy
- First-person plural overuse ("We are... We offer... We provide...")

---

## 3. Color System

### Primitives
```
--color-blue-900: #0A1628
--color-blue-800: #0D1E3D
--color-blue-700: #0F2752
--color-blue-600: #005BAC
--color-blue-500: #1A6EC5
--color-blue-400: #3D8FE0
--color-blue-100: #E8F1FB
--color-teal-500: #14B8A6
--color-teal-400: #2DD4C4
--color-teal-100: #CCFAF5
--color-slate-900: #0F172A
--color-slate-800: #1E293B
--color-slate-600: #475569
--color-slate-400: #94A3B8
--color-slate-200: #E2E8F0
--color-slate-100: #F1F5F9
--color-slate-50:  #F8FAFC
--color-white: #FFFFFF
```

### Semantic Tokens
```
--color-primary:        #005BAC   /* Royal blue — primary actions, headings */
--color-primary-dark:   #0F2752   /* Darker blue — hover states */
--color-primary-light:  #E8F1FB   /* Tint — backgrounds, badges */
--color-accent:         #14B8A6   /* Teal — highlights, icons, tags */
--color-accent-light:   #CCFAF5   /* Teal tint */
--color-dark:           #0F172A   /* Near-black — hero bg, dark sections */
--color-surface:        #F8FAFC   /* Off-white — page background */
--color-card:           #FFFFFF   /* Card background */
--color-border:         #E2E8F0   /* Borders, dividers */
--color-muted:          #475569   /* Secondary text */
--color-subtle:         #94A3B8   /* Caption, label text */
--color-text:           #1E293B   /* Primary body text */
```

### Usage Rules
- Primary blue: CTAs, active nav, section headings, key stats
- Teal accent: icons, tags, process step highlights, hover underlines
- Dark (#0F172A): hero section background, footer background
- Never use orange or amber as primary or accent — reserved for ManageEngine/Zoho
- Never use gradient blue-to-purple without structural purpose

---

## 4. Typography

**Heading font:** Plus Jakarta Sans (Google Fonts)
**Body font:** Inter (Google Fonts)

### Scale
```
Hero headline:    clamp(2.5rem, 5vw, 4rem)     — font-weight: 700
Section headline: clamp(1.75rem, 3vw, 2.5rem)  — font-weight: 700
Card title:       1.25rem                        — font-weight: 600
Body copy:        1rem / line-height: 1.7        — font-weight: 400
Label / caption:  0.875rem                       — font-weight: 500, text-muted
```

### Rules
- All headings use clamp() — never fixed px
- Line height for headings: 1.15
- Letter spacing for hero: -0.02em
- Body copy maximum width: 65ch

---

## 5. Spacing & Layout

**Base unit:** 4px (0.25rem)
**Section padding:** py-20 (5rem top/bottom) on desktop, py-12 on mobile
**Container max-width:** 1280px, px-6 on mobile, px-8 on tablet, auto on desktop
**Card gap:** gap-6 (1.5rem) standard, gap-8 (2rem) for feature grids
**Border radius:** rounded-xl (0.75rem) for cards, rounded-full for badges/tags

---

## 6. Component Tokens

### Buttons
```
Primary:   bg-[--color-primary] text-white hover:bg-[--color-primary-dark]
           px-6 py-3 rounded-lg font-semibold text-sm
Secondary: border border-[--color-border] text-[--color-text] hover:border-[--color-primary]
           px-6 py-3 rounded-lg font-semibold text-sm
Ghost:     text-[--color-primary] underline-offset-4 hover:underline
```

### Cards
```
bg-white border border-[--color-border] rounded-xl p-6 shadow-sm
hover: shadow-md translate-y-[-2px] transition-all duration-200
```

### Tags / Badges
```
bg-[--color-primary-light] text-[--color-primary] text-xs font-medium
px-3 py-1 rounded-full
```

---

## 7. Imagery & Illustration

**Photography style:**
- Real manufacturing environment — SMT lines, PCB close-ups, cleanroom, engineers at work
- No generic stock imagery (shaking hands, diverse office teams)
- Preferred: technical macro photography, workshop floor, product assembly

**Illustration style:**
- Where illustrations are needed: depict actual manufacturing processes or product cross-sections
- Built as inline SVG — no flat cartoon characters
- No abstract isometric scenes

**Icon library:** Lucide React exclusively — no custom SVG icons, no heroicons

---

## 8. Animation Guidelines

**Principles:** Purposeful, subtle, performance-first. Never decorative for its own sake.

| Animation | Usage |
|-----------|-------|
| Scroll reveal | Section entry — fade-up, 0.4s, stagger children by 0.1s |
| Counter animation | Statistics section — count up on scroll entry |
| Hover lift | Cards — translateY(-2px), shadow-md, 200ms ease |
| Logo marquee | Client logos strip — continuous left scroll |
| Button micro-interaction | Scale 0.98 on press, 150ms |
| Gradient movement | Hero background — slow 8s shift, subtle only |

**Forbidden animations:**
- Spinning loaders as decorative elements
- Bounce or elastic easing on content
- Parallax that causes layout shift

---

## 9. Vocabulary Standards

### Preferred Terms
- "Electronics Manufacturing Services" or "EMS" — not "electronic services"
- "PCB Assembly" — not "circuit board assembly"
- "SMT" — Surface Mount Technology
- "THT" — Through-Hole Technology
- "Wiring Harness Assembly" — not "wire harness"
- "Box Build" — not "box building"
- "Coil Winding" — not "coil assembly winding"
- "IATF 16949:2016" — include the year in certification references
- "ISO 9001:2015" — include the year

### Forbidden Terms
- "Best-in-class" without certification backing
- "Cutting-edge" (clichéd in EMS context)
- "Holistic" or "synergy"
- "Solutions provider" as standalone identity
- "State-of-the-art" without specifics

---

## 10. Brand Assets

**Logo:** To be placed at /public/images/logo.svg (obtain from client)
**Logo usage:**
- Minimum size: 120px wide
- Clear space: equal to the height of the letterform on all sides
- Never recolor the logo
- Dark backgrounds: use white/reversed version

**Favicon:** 32×32 SVG or PNG at /public/favicon.ico

---

## 11. Do Not

- Use orange or amber as primary or accent colors
- Add emoji to UI components
- Use blue-to-purple gradients without structural purpose
- Use decorative blobs or abstract shapes as backgrounds
- Leave Lorem ipsum or placeholder copy in any component
- Reproduce competitor design — structural familiarity is acceptable, replication is not
