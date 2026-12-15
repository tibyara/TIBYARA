# TIBYARA AI — Cloudflare Worker

This folder contains the private-server-side AI endpoint for the public TIBYARA GitHub Pages site.

## Free deployment

1. Sign in to Cloudflare and open **Workers & Pages**.
2. Choose **Create application** → **Import a repository**.
3. Connect GitHub if prompted and select `tibyara/TIBYARA`.
4. Set the Worker root directory to `cloudflare-worker`.
5. Deploy. Cloudflare should detect `wrangler.jsonc` and the Workers AI binding named `AI`.
6. If prompted to configure the AI binding manually, add a **Workers AI** binding named exactly `AI`.
7. Copy the deployed `https://tibyara-ai.<your-subdomain>.workers.dev` URL and add it to `AI_ENDPOINT` in the root `ai.html` file (or send the URL to the maintainer to complete that step).

The Worker uses `@cf/zai-org/glm-4.7-flash`, which is listed as available on Workers Free. Workers AI currently includes 10,000 Neurons/day at no charge on the Free plan. When the free daily allocation is exhausted, requests stop until the allocation resets; do not upgrade to a paid plan unless you choose to.

No model API key is required: the Worker uses the Cloudflare Workers AI binding. Never put Cloudflare account tokens or private credentials in `ai.html`.

The endpoint only accepts requests whose Origin is `https://tibyara.github.io`, limits message size and history, and keeps the system prompt on the server.
