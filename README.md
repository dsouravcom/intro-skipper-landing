# Intro Skipper website

Next.js landing page for the Intro Skipper Chrome and Firefox extensions.

## Run locally

```shell
npm install
npm run dev
```

Open http://localhost:3000 for the landing page and http://localhost:3000/feedback for the feedback form.

## Configure feedback

Copy `.env.example` to `.env.local` and fill in the values. Keep the local file and deployment secrets private.

1. In the Cloudflare dashboard, open **Turnstile** and create a Managed widget. Allow the production hostname (`introskipper.dsourav.com`) and your development hostname if needed.
2. Set `NEXT_PUBLIC_TURNSTILE_SITE_KEY` to the public site key and `TURNSTILE_SECRET_KEY` to the private key. Configure allowed hostnames in the Cloudflare dashboard.
3. Configure the SMTP provider's host, port, username and password. Use port 587 with `SMTP_SECURE=false` for STARTTLS or port 465 with `SMTP_SECURE=true` for implicit TLS, according to the provider. Some providers require a dedicated app password.
4. Set `SMTP_FROM` to a sender address authorized by your SMTP service, and `FEEDBACK_TO_EMAIL` to the personal email that should receive submissions. Optional visitor email is used as Reply-To.
5. Restart the dev server or rebuild after setting the public site key.

The form submits to `POST /api/feedback`. The server validates the fields and checks the Turnstile token and feedback action before using Nodemailer to deliver the message. Cloudflare's widget configuration controls allowed hostnames. If any required service configuration is missing, the form cannot send feedback.

The Cloudflare dummy site keys can be used to preview the widget. The server checks the feedback action, so use a real widget for an end-to-end delivery test.

## Deploy

Deploy this project to a Next.js-compatible Node.js host with outbound HTTPS and SMTP access, and add the environment variables from `.env.example` to that host. Enable the correct production hostname in Turnstile before building the site. Both extension popups link to `https://introskipper.dsourav.com/feedback`.

The former `/contact`, `/contact.html`, `/index.html` and `/privacy.html` URLs redirect to their new counterparts.

```shell
npm run lint
npm run build
npm start
```

## References

- [Cloudflare Turnstile](https://developers.cloudflare.com/turnstile/get-started/)
- [Server-side token validation](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/)
- [Nodemailer SMTP configuration](https://nodemailer.com/smtp/)
