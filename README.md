# ALEYNA Turkish Furniture

The ALEYNA website is a Next.js 16 / React 19 application with English, Amharic and Tigrinya content.

The live furniture catalogue now reads from the MySQL database provided by the hosting account. It uses three tables: `categories`, `products` and `made_to_order_designs`. Catalogue reads happen on the Next.js server; MySQL credentials are never exposed in browser code.

## Hosting setup

1. Create a MySQL database and user in Plesk.
2. Import `database/schema.sql` through phpMyAdmin.
3. Export existing Google Sheets tabs as CSV and import them into the matching MySQL tables if you are migrating existing catalogue data.
4. Configure `MYSQL_HOST`, `MYSQL_PORT`, `MYSQL_DATABASE`, `MYSQL_USER`, `MYSQL_PASSWORD` and `MYSQL_CONNECTION_LIMIT` in Plesk's Node.js environment.
5. Pull the GitHub changes, run `npm install`, then `npm run build` and restart the Node.js application.

See [MYSQL_DATABASE_SETUP.md](MYSQL_DATABASE_SETUP.md) for the detailed Plesk and phpMyAdmin instructions.

## Important

- Public pages read only approved columns from the database.
- The internal `products.price_etb` column is not selected by the public website.
- Manage records through phpMyAdmin; the site does not expose a public database administration endpoint.
- Database catalogue changes are cached for about 60 seconds.
- Keep `.env.local` and all database credentials out of GitHub.
