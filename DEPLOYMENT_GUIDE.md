# ALEYNA Plesk Deployment and MySQL Operations Guide

This project is deployed as a Next.js Node.js application through Plesk. The product catalogue, categories and made-to-order designs are stored in the MySQL database created in the hosting account.

## 1. Before deployment

1. Confirm the Plesk domain's application root contains `package.json`.
2. Create the MySQL database and user in **Plesk → Websites & Domains → Databases**.
3. Import `database/schema.sql` using phpMyAdmin.
4. If migrating existing spreadsheet records, export the `Categories`, `Products` and `MadeToOrderDesigns` tabs as CSV and import them into their matching tables. Import categories before products.
5. Back up the current database before importing or replacing production data.
6. Keep database credentials out of GitHub.

## 2. Configure environment variables

In **Plesk → Websites & Domains → Node.js → Environment variables**, configure:

| Variable | Value |
|---|---|
| `MYSQL_HOST` | The exact database host shown in Plesk (often `localhost`) |
| `MYSQL_PORT` | Usually `3306` |
| `MYSQL_DATABASE` | Your Plesk database name |
| `MYSQL_USER` | The database user |
| `MYSQL_PASSWORD` | The database user's password |
| `MYSQL_CONNECTION_LIMIT` | `5` |
| `NEXT_PUBLIC_SITE_URL` | `https://aleynaturkishfurniture.com.et` |

These MySQL variables are server-side only. Never prefix them with `NEXT_PUBLIC_`.

For local development, use the same variables in `.env.local`; do not commit that file.

## 3. Install, build and start

After pulling the latest `master` branch in Plesk:

```bash
npm install
npm run build
npm run start
```

The repository's build command is `next build --webpack`, retained for compatibility with the current hosting server. In Plesk, use the Node.js controls to restart the application after a successful build. Configure the startup script according to the Plesk Node.js/Passenger setup provided by the hosting company.

Run `npm install` rather than `npm ci` after this database migration so npm can update the lockfile for the new `mysql2` dependency.

## 4. Database tables and data management

The schema file creates:

- `categories`: the active categories used by product and design filters.
- `products`: ready-stock products. The website deliberately does not select `price_etb`.
- `made_to_order_designs`: custom furniture designs. Both `active=1` and `available_for_order=1` are required to publish a design.

Use phpMyAdmin to add and edit records. Products require a matching category row. Use unique lowercase URL slugs with hyphens. Keep image URLs publicly readable and use HTTPS. The `gallery_urls` field accepts pipe-separated URLs or a JSON string array.

The application reads these tables through parameter-free, fixed SELECT statements. Database writes are not exposed to visitors. The website caches catalogue reads for about 60 seconds.

See [MYSQL_DATABASE_SETUP.md](MYSQL_DATABASE_SETUP.md) for CSV import instructions, the field mapping and troubleshooting.

## 5. Production checks

After deployment, verify:

- `/en`, `/am`, `/ti`
- `/{locale}/collections`
- `/{locale}/collections/{real-product-slug}`
- `/{locale}/furniture-designs`
- `/{locale}/furniture-designs/{real-design-slug}`
- `/sitemap.xml` and `/robots.txt`

Confirm that product/category records marked inactive do not appear, the made-to-order rows require both publication flags, images load, and all three locales work.

## 6. Troubleshooting

| Symptom | Check |
|---|---|
| Sample products appear | Check the Plesk Node.js environment variables, database host and user privileges; inspect server logs. |
| Categories appear but products do not | Check `products.active=1`, supported `category_id`, and that the category is active. |
| Made-to-order list is empty | Check both `active=1` and `available_for_order=1`. |
| MySQL access denied | Verify database name, username, password, host and privileges in Plesk. |
| Changes are delayed | Wait for the approximately 60-second cache to expire. |
| NPM reports package-lock out of sync | Run `npm install` in the application root to refresh `package-lock.json`. |
| Build still fails on SWC | Keep `"build": "next build --webpack"`; a server OS/GLIBC upgrade may still be needed for native SWC. |
