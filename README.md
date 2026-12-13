# SHRI GANPATI CAKE PALACE (श्री गणपति केक पैलेश)

Customer-facing React + Vite + Vercel Serverless storefront for **Shri Ganpati Cake Palace**, Sangat Mod, Rajoli, Bihar, India — with a centralized **Neon PostgreSQL** product catalog and **Cloudinary** image hosting managed directly through Google AI Studio prompts.

---

## Business Details Preserved

- **Business Name (Hindi):** श्री गणपति केक पैलेश
- **Business Name (English):** SHRI GANPATI CAKE PALACE
- **Proprietor:** शुभम कुमार
- **Location:** संगत मोड़, रजौली, बिहार, भारत (Sangat Mod, Rajoli, Bihar, India)
- **Primary WhatsApp Number:** `+919631641077`
- **Secondary Contact Number:** `+918862840983`
- **Instagram:** [@ganpati_cake](https://www.instagram.com/ganpati_cake/)

---

## Architecture Overview

- **Frontend:** React 19 + TypeScript + Vite (`dist/`) + Tailwind CSS v4 (Light & Dark Mode)
- **Backend API (Vercel Serverless Functions):** Node.js 22.x (`api/**/*.ts`)
  - `GET /api/products`: Reads the shared product catalog from Neon PostgreSQL (`products` table) so every customer device sees the same live catalog.
  - `GET /api/private-space`: Serves Private Celebration Lounge details.
  - `POST /api/orders`: Validates and optionally logs customer WhatsApp order summaries in Neon (`orders` table).
  - `/api/[...path]`: JSON `404` catch-all preventing unknown API paths from returning HTML.
- **No Admin Panel:** All Admin Login pages, `/owner-access`, `/owner-dashboard`, `/api/admin/*` routes, and Upstash Redis auth have been permanently removed.
- **No Browser Product DB:** `localStorage` and `IndexedDB` are no longer used as the product catalog database (browser storage is only used for the customer's shopping cart, contact draft, and Light/Dark theme preference).

---

## Required Environment Variables (AI Studio & Vercel)

Configure these strictly as **server-side** environment variables (never prefix with `VITE_`):

| Variable | Required For | Description |
| --- | --- | --- |
| `DATABASE_URL` | Neon PostgreSQL | Neon pooled Postgres connection string (`postgresql://...sslmode=require`). (`POSTGRES_URL` or `NEON_DATABASE_URL` also work.) |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary Images | Your Cloudinary cloud name |
| `CLOUDINARY_API_KEY` | Cloudinary Images | Your Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Cloudinary Images | Your Cloudinary API secret |

> **Important:** If `DATABASE_URL` or Cloudinary variables are missing, the AI Studio catalog script will refuse to fake a save and will explicitly report which variables are missing. While `DATABASE_URL` is unconfigured, the storefront falls back read-only to preserved starter items without pretending database writes succeeded.

---

## Managing Products via Google AI Studio Prompts

Share product instructions directly in Google AI Studio (for example):

```text
ADD PRODUCT:
Product Name: Chocolate Cake
Price: ₹500
Category: Customized Cakes
Description: Fresh Chocolate Cake
Image: [Uploaded Product Image]
Availability: Available
```

Or run the server-side catalog CLI directly from the workspace terminal:

```bash
# Check Neon & Cloudinary configuration status
npx tsx scripts/catalog.ts status

# Create database tables and safely migrate existing starter products once
npx tsx scripts/catalog.ts migrate

# List all products in Neon PostgreSQL
npx tsx scripts/catalog.ts list

# Add a product (uploads image to Cloudinary when --image is passed)
npx tsx scripts/catalog.ts add --name "Chocolate Cake" --price 500 --category "Customized Cakes" --description "Fresh Chocolate Cake" --image "public/assets/aistudio/cake.jpg" --available true

# Update a product by ID or exact name
npx tsx scripts/catalog.ts update --match "Chocolate Cake" --price 550 --available true

# Delete a product only when explicitly requested
npx tsx scripts/catalog.ts delete --match "Chocolate Cake"
```
