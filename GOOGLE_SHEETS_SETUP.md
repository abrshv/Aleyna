# Legacy Google Sheets integration (retired)

The live ALEYNA website no longer reads its product catalogue from Google Sheets. The current production data source is the hosting account's MySQL database.

Use [MYSQL_DATABASE_SETUP.md](MYSQL_DATABASE_SETUP.md) for the active setup, database schema, CSV migration instructions and phpMyAdmin management steps.

The historical Apps Script source remains in `google-apps-script/Code.gs` as a reference only. Do not configure `GOOGLE_SHEETS_WEB_APP_URL`; the application now reads MySQL using server-side environment variables.
