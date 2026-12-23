AFFAN website with working contact-form backend

Files:
- public/index.html: website homepage and contact form
- server.js: Express server and secure email endpoint
- package.json: dependencies and start command

The parent/guardian managing the Render service must add these Render environment variables:
- RESEND_API_KEY
- CONTACT_TO_EMAIL
- CONTACT_FROM_EMAIL

Never put the Resend API key in index.html or commit it to GitHub.
CONTACT_FROM_EMAIL must be an approved sender address/domain in the Resend account.
