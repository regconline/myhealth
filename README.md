# MyHealth Medical Centre & Clinic — Website (Version 1)

Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · Framer Motion · Lucide.
Static, no database or custom backend.

## Run locally
```bash
npm install
npm run dev
```

## Where to change things
| What | File |
|---|---|
| Phone numbers, emails, address, hours, social links, doctor details | `lib/site.ts` |
| Services and their descriptions | `lib/services.ts` |
| Blog articles | `lib/posts.ts` |

### Doctor photograph
1. Save the photo as `public/images/dr-mehmood-badat.jpg` (portrait, at least 900 × 1125 px).
2. In `lib/site.ts`, set `doctor.photo: "/images/dr-mehmood-badat.jpg"`.

### Navitas
Set `NEXT_PUBLIC_NAVITAS_PORTAL_URL` (and optionally `NEXT_PUBLIC_NAVITAS_REGISTER_URL`) in Vercel → Project → Settings → Environment Variables to the practice's own Navitas patient-portal link, then redeploy. Until set, buttons open navitas.co.za.

### Contact form
Uses FormSubmit (`https://formsubmit.co`). The **first** submission sends an activation email to `NEXT_PUBLIC_FORM_EMAIL` (default `myhealth00088013@gmail.com`) — click the link once to activate delivery.

### Operating hours
Hours in `lib/site.ts` are shown with a "subject to confirmation" note. Set `hoursConfirmed: true` once confirmed.
