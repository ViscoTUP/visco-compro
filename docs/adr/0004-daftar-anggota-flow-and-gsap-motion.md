---
status: accepted
---

# Split Member Recruitment CTA (External Google Form) & Desktop-Conditional GSAP Motion

Following `/grill-with-docs` review and live anti-slop design research (`tailwindcss.com`, `expo.dev`, `cal.com`, `astro.build`), `visco-compro` separates **Daftar Anggota** (community onboarding via external Google Form) from **Masuk LMS** (Batch learning enrollment) and upgrades the landing page with an architectural Blueprint + Tactile Hero layout powered by conditionally loaded `gsap` + `ScrollTrigger`.

## Considered Options

- **CTA Flow — Option 1 (Chosen): Separate `memberRecruitmentOpen` + `memberFormUrl` from `registrationOpen` + `LMS_URL`.** Navbar, Hero, `#cara-gabung`, and Final CTA prioritize `Daftar Anggota` (falling back to `@visco.tup` when recruitment is closed), while `#path` and `#cara-gabung` expose `Masuk LMS` when `registrationOpen = true`. Zero internal PII forms live on `visco-compro`.
- **CTA Flow — Option 2 (Rejected): Overload `LMS_URL` / `registrationOpen` with Google Form.** Mixes domain terms (**Anggota** vs **Peserta** in `GLOSSARY.md`) and breaks as soon as `visco-lms` launches.
- **Motion — Option 1 (Chosen): Dynamic import `gsap` + `ScrollTrigger` on desktop (`>= 1024px`) under `prefers-reduced-motion: no-preference`, raising built JS ceiling from `30 KB` to `55 KB` gzip (`lenis` still forbidden).** Mobile `390px` downloads zero GSAP runtime while desktop gets a single purposeful pinned-chapters moment in `#cara-belajar` without per-card fade-up AI slop.
- **Motion — Option 2 (Rejected): CSS-only without GSAP or eager bundle on mobile.** Avoids any bundle adjustment, but cannot smoothly orchestrate the Hero entrance timeline and pinned desktop chapter stage transitions requested by the owner.

## Consequences

- `src/content/site.json` adds `memberRecruitmentOpen`, `memberFormLabel`, `memberClosedLabel`, and optional `memberFormUrl` (required by Zod `.superRefine` whenever `memberRecruitmentOpen === true`).
- `scripts/check-release-gate.mjs` permits `gsap` while keeping `lenis` forbidden and raising `MAX_JS_GZIP_BYTES` to `55 * 1024`.
- `/kebijakan-privasi` clarifies that `visco-compro` collects zero data directly and links externally to Visco's official Google Form.
