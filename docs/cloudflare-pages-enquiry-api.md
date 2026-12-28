# Enquiry API configuration

The React app reads the Worker base URL from `VITE_ENQUIRY_API_URL`. The current public Worker URL is also used as a fallback when this variable is not set.

## Local development

Copy `.env.example` to `.env.local` and keep the Worker URL as its value:

```text
VITE_ENQUIRY_API_URL=https://zenith-enquiry-api.abdulalsudais.workers.dev
```

Restart Vite after changing environment variables.

## Cloudflare Pages

In the Pages project, open **Settings → Variables and Secrets** and set `VITE_ENQUIRY_API_URL` to `https://zenith-enquiry-api.abdulalsudais.workers.dev` for both Production and Preview if preview deployments should use the Worker. This URL is public configuration, not a credential.

The Worker must allow the Pages production origin (and the preview origin when used) in its origin policy. A blocked origin returns HTTP 403 and the form continues to offer the WhatsApp handoff.

After changing the Pages variable, trigger a new production deployment so Vite includes the configured value in the built client bundle. Check the deployed site and confirm the Worker health endpoint responds before testing a real enquiry. The Worker currently acknowledges an enquiry; it does not store it or notify the sales team. Customers still need to review and send the prepared WhatsApp message.
