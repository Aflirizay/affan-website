AFFAN website with working contact-form backend

Files:
- index.html: website homepage and contact form
- server.js: Express server and secure email endpoint
- package.json: dependencies and start command

The parent/guardian managing the Render service must add these Render environment variables:
- RESEND_API_KEY
- CONTACT_TO_EMAIL
- CONTACT_FROM_EMAIL (optional, see below)

Never put the Resend API key in index.html or commit it to GitHub.
Without CONTACT_FROM_EMAIL, mail is sent from onboarding@resend.dev, which only
delivers to the email address the Resend account was created with, so set
CONTACT_TO_EMAIL to that address. To send elsewhere, verify a domain in Resend and
set CONTACT_FROM_EMAIL to an address on it.

The site itself is on GitHub Pages; its form posts to https://affan-website.onrender.com.
