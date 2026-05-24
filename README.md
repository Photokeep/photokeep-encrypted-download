# Photokeep Encrypted Download

Cloudflare Worker frontend for downloading encrypted original files from Photokeep by Photo ID.

The page guides users through two steps:

1. Enter a Photo ID and complete Turnstile verification to download the encrypted original file.
2. Download Photokeep Verifier from GitHub Releases and verify the file locally with the user's personal key.

## Local Development

```bash
npm install
npm run dev
```

## Deploy

```bash
npm install
npm run deploy
```

## Configuration

Defaults are defined in `wrangler.toml`:

```toml
API_BASE_URL = "https://example.com"
TURNSTILE_SITE_KEY = "replace-with-your-turnstile-site-key"
VERIFIER_RELEASE_URL = "https://github.com/Photokeep/photokeep-verifier/releases/latest"
```

Before deployment, replace `API_BASE_URL` with your API endpoint and `TURNSTILE_SITE_KEY` with your Cloudflare Turnstile site key.

After deployment, add the Worker domain to the allowed domains in the Cloudflare Turnstile dashboard.
