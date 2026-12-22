# Karina Support

A mobile-first static support website for Karina Support.

## Current features
- Arabic RTL responsive landing page.
- Support, account review/verification, and general contact categories.
- Contact form builds an email draft using `mailto:`. The user must review and send it.
- Arabic privacy policy and terms pages.
- No database, login, analytics, or server-side ticket storage.

## Deploy to Vercel
1. Create a new GitHub repository named `karina-support`.
2. Upload all files from this folder to the repository root.
3. In Vercel, import the GitHub repository.
4. Framework preset: Other. Build command: leave empty. Output directory: `.`.
5. Deploy.

## Important
This version does not implement identity verification or account authentication. It only lets a user request a manual review by email. Do not ask users for passwords or one-time verification codes. Update the privacy policy before adding analytics, storage, login, or ticket processing.
