/**
 * ALEYNA Turkish Furniture - public read-only catalogue feed.
 * Publishes only whitelisted fields from Products and Categories.
 * There is intentionally no doPost() or spreadsheet-write functionality.
 */

const PRODUCT_HEADERS = [
  'id', 'slug', 'name_en', 'name_am', 'name_ti', 'category_id',
  'description_en', 'description_am', 'description_ti', 'price_etb',
  'image_url', 'gallery_urls', 'material_en', 'material_am', 'material_ti',
  'color_en', 'color_am', 'color_ti', 'dimensions', 'featured',
  'available', 'active', 'sort_order'
];

const CATEGORY_HEADERS = [
  'id', 'slug', 'name_en', 'name_am', 'name_ti', 'image_url', 'active', 'sort_order'
];

function doGet() {
  try {
    const spreadsheet = getSpreadsheet_();
    const products = readActiveRows_(spreadsheet, 'Products', PRODUCT_HEADERS);
    const categories = readActiveRows_(spreadsheet, 'Categories', CATEGORY_HEADERS);

    return jsonOutput_({
      success: true,
      updatedAt: new Date().toISOString(),
      products: products,
      categories: categories
    });
  } catch (error) {
    return jsonOutput_({
      success: false,
      message: safeErrorMessage_(error),
      updatedAt: new Date().toISOString(),
      products: [],
      categories: []
    });
  }
}

function getSpreadsheet_() {
  // Use the explicit ID first: web-app executions do not always have an active UI spreadsheet.
  const spreadsheetId = PropertiesService.getScriptProperties().getProperty('SPREADSHEET_ID');
  if (spreadsheetId) return SpreadsheetApp.openById(spreadsheetId);

  // Fallback is useful for manual testing from a spreadsheet-bound script editor.
  const active = SpreadsheetApp.getActiveSpreadsheet();
  if (active) return active;
  throw new Error('Spreadsheet not found. Set SPREADSHEET_ID in Apps Script Project Settings > Script properties.');
}

function readActiveRows_(spreadsheet, sheetName, allowedHeaders) {
  const sheet = spreadsheet.getSheetByName(sheetName);
  if (!sheet) throw new Error('Required worksheet is missing: ' + sheetName);

  const values = sheet.getDataRange().getDisplayValues();
  if (!values || values.length === 0 || values[0].every(function (cell) { return !String(cell).trim(); })) {
    throw new Error('Worksheet has no header row: ' + sheetName);
  }

  const headers = values[0].map(function (header) { return String(header).trim(); });
  const missing = allowedHeaders.filter(function (header) { return headers.indexOf(header) === -1; });
  if (missing.length) throw new Error(sheetName + ' is missing required columns: ' + missing.join(', '));

  const indexes = {};
  headers.forEach(function (header, index) { indexes[header] = index; });
  const output = [];

  for (let rowIndex = 1; rowIndex < values.length; rowIndex += 1) {
    const row = values[rowIndex];
    if (row.every(function (cell) { return !String(cell).trim(); })) continue;

    const record = {};
    allowedHeaders.forEach(function (header) {
      if (Object.prototype.hasOwnProperty.call(indexes, header)) {
        record[header] = row[indexes[header]];
      }
    });

    // Fail closed: only explicitly active rows are made public.
    if (parseBoolean_(record.active) !== true) continue;
    output.push(record);
  }
  return output;
}

function parseBoolean_(value) {
  const normalized = String(value == null ? '' : value).trim().toLowerCase();
  if (['true', 'yes', 'y', '1', 'active', 'available'].indexOf(normalized) !== -1) return true;
  if (['false', 'no', 'n', '0', 'inactive', 'unavailable', ''].indexOf(normalized) !== -1) return false;
  return false;
}

function jsonOutput_(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

function safeErrorMessage_(error) {
  // Return configuration-oriented errors only. Do not expose stack traces or credentials.
  const message = error && error.message ? String(error.message) : 'The catalogue feed could not be generated.';
  return message.slice(0, 240);
}
