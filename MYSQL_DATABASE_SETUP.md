# ALEYNA MySQL catalogue setup (Plesk)

The ALEYNA Next.js website reads its public catalogue directly from the MySQL database attached to the hosting account. Google Sheets is no longer used as the live data source.

The database contains three tables:

- `categories`: public furniture categories and localized names.
- `products`: ready-stock catalogue items.
- `made_to_order_designs`: furniture designs that customers can request.

The website reads these tables on the server. Database credentials are never sent to the browser.

## 1. Create the database in Plesk

1. Sign in to Plesk.
2. Open **Websites & Domains → Databases**.
3. Select **Add Database**.
4. Create a database, for example `aleyna_catalogue`.
5. Create a database user and a strong password. Grant that user access to this database.
6. Note the exact database host shown by Plesk (often `localhost`), database name, username and port (usually `3306`).

Do not use your Plesk login password as the database password.

## 2. Create the tables

1. Open the database in **phpMyAdmin** from Plesk.
2. Select the database.
3. Open the **Import** tab.
4. Upload `database/schema.sql` from this repository and import it.
5. Confirm that the three tables `categories`, `products` and `made_to_order_designs` exist.

The schema uses InnoDB and utf8mb4. It does not create a database or users; Plesk does that in Step 1.

## 3. Add the existing spreadsheet data (optional migration)

If you already maintain products in Google Sheets, export each worksheet as a CSV file first. Keep the first row as the header row.

Import in this order because products refer to categories:

1. **Categories worksheet → `categories` table**
2. **Products worksheet → `products` table**
3. **MadeToOrderDesigns worksheet → `made_to_order_designs` table**

In phpMyAdmin, open the target table → **Import**, select its CSV file, choose comma as the column separator, enable the option that the first line contains column names, and start the import. Before importing, convert Google Sheets boolean text values to MySQL numeric values: replace `TRUE` with `1` and `FALSE` with `0` in `active`, `featured`, `available` and `available_for_order`. Leave blank `available` values as SQL NULL when possible.

The column names in the schema follow the existing spreadsheet headers. The Products CSV may include `price_etb`; that field is stored for internal use and is deliberately excluded from all public website queries.

For `gallery_urls`, either keep the existing pipe-separated format (`https://.../one.jpg|https://.../two.jpg`) or use a JSON string array. Use direct public HTTPS image URLs. Set `active=1` only for records approved for publishing. Made-to-order rows also need `available_for_order=1`.

CSV import is optional. The repository does not contain your private live spreadsheet rows, so those records must be exported from your Google account and imported by you.

## 4. Configure the Next.js application

In Plesk, open **Websites & Domains → Node.js → Environment variables** (the exact location may vary by Plesk version) and add these server-side variables:

| Variable | Example / value |
|---|---|
| `MYSQL_HOST` | The database host shown in Plesk, often `localhost` |
| `MYSQL_PORT` | `3306` unless Plesk shows another port |
| `MYSQL_DATABASE` | The database name created in Step 1 |
| `MYSQL_USER` | The database user created in Step 1 |
| `MYSQL_PASSWORD` | The database user's password |
| `MYSQL_CONNECTION_LIMIT` | `5` |

Do not put any of these values in a `NEXT_PUBLIC_*` variable. Do not commit them to GitHub or put them in frontend code.

If you use a local `.env.local` file for development, add the same variables there and keep that file out of Git.

## 5. Install and build on Plesk

After pulling the latest `master` branch from GitHub:

1. Open **Node.js** in Plesk.
2. Confirm the application root is the folder containing `package.json`.
3. Run **NPM Install** (or run `npm install` in the application root). This installs `mysql2` and synchronizes `package-lock.json`.
4. Confirm all six MySQL environment variables are saved.
5. Run `npm run build`.
6. Start or restart the Node.js application using the Plesk Node.js controls.

The production build script remains `next build --webpack` for compatibility with the hosting server's current native SWC/GLIBC limitation.

## 6. Manage the catalogue

Use Plesk's **phpMyAdmin** to add, edit, publish or hide rows. No spreadsheet or public database administration endpoint is exposed by the website.

- Add a category row before adding products in that category.
- Set `categories.active=1` to show a category; set it to `0` to hide it.
- Set `products.active=1` to publish a product; set it to `0` to hide it.
- Set `products.featured=1` to show a product in the homepage featured section.
- Set `products.available=0` for unavailable products, `1` for available products, or `NULL` when availability is not confirmed.
- Set `made_to_order_designs.active=1` and `available_for_order=1` to publish an orderable design.
- Use unique URL-safe slugs (lowercase letters, numbers and hyphens).

Changes appear after the server cache expires (about 60 seconds). The Next.js app uses read-only SELECT queries; phpMyAdmin is the management interface.

## 7. Important security notes

- Keep database credentials only in Plesk's server-side environment variables.
- Use a dedicated database account for the application, with SELECT access to these three tables when your hosting provider allows separate users. Use phpMyAdmin/Plesk administration for edits.
- Do not grant public or remote database access unless your hosting provider explicitly requires it.
- Do not store customer passwords, payment details or private customer data in the public catalogue tables.
- `price_etb` is deliberately not selected by the public product query. Do not add internal cost or supplier columns to public page queries.
- Use HTTPS for the website and strong unique database credentials.

## Troubleshooting

| Problem | Check |
|---|---|
| Website shows sample products | Check the Plesk Node.js environment variables, database host, user permissions and server logs. |
| Categories appear but products do not | Confirm product `active=1`, a valid `category_id`, and that the corresponding category is active. |
| Made-to-order section is empty | Confirm rows exist with both `active=1` and `available_for_order=1`. |
| MySQL access denied | Recheck database username, password, host and privileges in Plesk. |
| New edits are not visible | Wait for the 60-second data cache to expire, then refresh. |
| `npm ci` complains about the lockfile | Run `npm install` after pulling the updated package manifest so npm regenerates the lockfile. |
