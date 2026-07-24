# ParkVahan Landing Page — Google Cloud Deployment Guide

This project is built with **Next.js 16**, **Tailwind CSS**, and **pnpm**, and is deployed to **Google Cloud Run** with a Google Cloud Load Balancer mapping `parkvahan.com` and `www.parkvahan.com`.

---

## Prerequisites

1. **Google Cloud CLI (`gcloud`)**:
   Download & install from [cloud.google.com/sdk](https://cloud.google.com/sdk/docs/install).

2. **Authenticate & Set Project**:
   ```powershell
   gcloud auth login
   gcloud config set project parkvahan-503310
   ```

---

## Environment Variables (`.env`)

Next.js separates environment variables into:
- `NEXT_PUBLIC_*`: Exposed to the browser (baked into the bundle at build time).
- Server-only variables: Secret keys used only on the server.

### 1. Local Development (`.env.local`)
Create a `.env.local` file in the root directory:
```env
# Optional — Contact form delivery via Web3Forms (https://web3forms.com)
NEXT_PUBLIC_WEB3FORMS_KEY=your_web3forms_key_here
```

### 2. Passing Environment Variables to Cloud Run

#### Option A: Set via `gcloud` deploy command (Recommended for runtime vars)
```powershell
gcloud run deploy parkvahan-web `
  --source . `
  --region asia-south1 `
  --set-env-vars NEXT_PUBLIC_WEB3FORMS_KEY=your_key_here `
  --project parkvahan-503310
```

#### Option B: Updating existing Cloud Run environment variables
```powershell
gcloud run services update parkvahan-web `
  --region asia-south1 `
  --set-env-vars NEXT_PUBLIC_WEB3FORMS_KEY=your_key_here `
  --project parkvahan-503310
```

---

## Required Project Setup Files

Ensure the following configuration files exist before deploying:

### 1. `next.config.mjs`
Enables `standalone` output mode to keep the Docker image small (~200MB instead of 1GB+):
```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  turbopack: {
    root: import.meta.dirname,
  },
}

export default nextConfig
```

### 2. `pnpm-workspace.yaml`
Required for `pnpm` v11+ to allow native build scripts (e.g. `sharp`):
```yaml
packages:
  - .

allowBuilds:
  sharp: true
```

### 3. `Dockerfile`
Multi-stage build for production:
```dockerfile
FROM node:22-alpine AS base

# --- Stage 1: Install dependencies ---
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

RUN corepack enable pnpm

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

# --- Stage 2: Build application ---
FROM base AS builder
WORKDIR /app

RUN corepack enable pnpm

COPY --from=deps /app/node_modules ./node_modules
COPY . .

RUN pnpm build

# --- Stage 3: Production runner ---
FROM base AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV PORT=8080
ENV HOSTNAME="0.0.0.0"

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 8080

CMD ["node", "server.js"]
```

---

##  How to Deploy to Google Cloud Run

To deploy or redeploy the application to Google Cloud Run, run:

```powershell
gcloud run deploy parkvahan-web `
  --source . `
  --region asia-south1 `
  --allow-unauthenticated `
  --port 8080 `
  --memory 512Mi `
  --min-instances 0 `
  --max-instances 3 `
  --project parkvahan-503310 `
  --quiet
```

### Enable Public Access (Bypass IAM Policy Restrictions)
If your GCP organization blocks `allUsers` invoker permissions, run:
```powershell
gcloud run services update parkvahan-web `
  --region=asia-south1 `
  --project=parkvahan-503310 `
  --no-invoker-iam-check `
  --ingress=all
```

---

## 🌐 Custom Domain & Load Balancer Setup

### Infrastructure Architecture
- **Static IP**: `8.233.61.59` (`parkvahan-ip`)
- **Serverless NEG**: `parkvahan-neg` (pointing to `parkvahan-web` in `asia-south1`)
- **Backend Service**: `parkvahan-backend`
- **Managed SSL**: `parkvahan-ssl` (`parkvahan.com`, `www.parkvahan.com`)

### DNS Configuration (GoDaddy)
Add the following DNS records in your domain registrar (GoDaddy):

| Type | Name | Value / Target | TTL | Notes |
|---|---|---|---|---|
| **A** | `@` | `8.233.61.59` | `1 Hour` | Points root domain to GCP Load Balancer |
| **CNAME** | `www` | `parkvahan.com.` | `1 Hour` | Resolves www to root domain |

---

## 🧪 Verification Commands

Check Cloud Run service status:
```powershell
gcloud run services describe parkvahan-web --region=asia-south1 --project=parkvahan-503310
```

Test HTTP endpoint:
```powershell
Invoke-WebRequest -Uri "https://parkvahan-web-373861860424.asia-south1.run.app" -Method Head
```
