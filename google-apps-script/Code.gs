
/**
 * ALEYNA Turkish Furniture - Public Read-Only Catalogue Feed
 *
 * Publishes three datasets:
 * 1. Products             - Ready-made furniture
 * 2. Categories           - Store categories
 * 3. MadeToOrderDesigns   - Furniture designs manufactured after ordering
 *
 * Security:
 * - Only explicitly active records are published.
 * - Made-to-order designs must also be available_for_order = TRUE.
 * - Only whitelisted columns are published.
 * - No doPost() or spreadsheet-write functionality.
 */


/* =========================================
   1. PRODUCTS WORKSHEET HEADERS
========================================= */

const PRODUCT_HEADERS = [
  'id',
  'slug',
  'name_en',
  'name_am',
  'name_ti',
  'category_id',
  'description_en',
  'description_am',
  'description_ti',
  // price_etb may remain in the worksheet for internal management; do not publish it.
  'image_url',
  'gallery_urls',
  'material_en',
  'material_am',
  'material_ti',
  'color_en',
  'color_am',
  'color_ti',
  'dimensions',
  'featured',
  'available',
  'active',
  'sort_order'
];


/* =========================================
   2. CATEGORIES WORKSHEET HEADERS
========================================= */

const CATEGORY_HEADERS = [
  'id',
  'slug',
  'name_en',
  'name_am',
  'name_ti',
  'image_url',
  'active',
  'sort_order'
];


/* =========================================
   3. MADE-TO-ORDER DESIGNS HEADERS
========================================= */

const DESIGN_HEADERS = [
  'id',
  'slug',

  'name_en',
  'name_am',
  'name_ti',

  'category_en',
  'category_am',
  'category_ti',

  'description_en',
  'description_am',
  'description_ti',

  'image_url',
  'gallery_urls',

  'material_en',
  'material_am',
  'material_ti',

  'color_en',
  'color_am',
  'color_ti',

  'dimensions',

  'customization_options',

  // price_type and price_etb may remain in the worksheet for internal management; do not publish them.
  'lead_time_en',
  'lead_time_am',
  'lead_time_ti',

  'available_for_order',

  'active',
  'sort_order'
];


/* =========================================
   4. MAIN PUBLIC API
========================================= */

function doGet() {
  try {

    const spreadsheet = getSpreadsheet_();

    // Read ready-made furniture
    const products = readActiveRows_(
      spreadsheet,
      'Products',
      PRODUCT_HEADERS
    );

    // Read store categories
    const categories = readActiveRows_(
      spreadsheet,
      'Categories',
      CATEGORY_HEADERS
    );

    // Read made-to-order designs
    // Only active designs accepting orders are published.
    const madeToOrderDesigns = readActiveRows_(
      spreadsheet,
      'MadeToOrderDesigns',
      DESIGN_HEADERS
    ).filter(function (design) {

      return parseBoolean_(
        design.available_for_order
      ) === true;

    });

    // Return all three datasets in one JSON response
    return jsonOutput_({

      success: true,

      updatedAt: new Date().toISOString(),

      products: products,

      categories: categories,

      madeToOrderDesigns: madeToOrderDesigns

    });

  } catch (error) {

    return jsonOutput_({

      success: false,

      message: safeErrorMessage_(error),

      updatedAt: new Date().toISOString(),

      products: [],

      categories: [],

      madeToOrderDesigns: []

    });

  }
}


/* =========================================
   5. GET GOOGLE SPREADSHEET
========================================= */

function getSpreadsheet_() {

  // Use explicit spreadsheet ID first.
  const spreadsheetId = PropertiesService
    .getScriptProperties()
    .getProperty('SPREADSHEET_ID');

  if (spreadsheetId) {
    return SpreadsheetApp.openById(spreadsheetId);
  }

  // Fallback for spreadsheet-bound scripts.
  const active = SpreadsheetApp.getActiveSpreadsheet();

  if (active) {
    return active;
  }

  throw new Error(
    'Spreadsheet not found. Set SPREADSHEET_ID in Apps Script Project Settings > Script properties.'
  );
}


/* =========================================
   6. READ ACTIVE WORKSHEET ROWS
========================================= */

function readActiveRows_(
  spreadsheet,
  sheetName,
  allowedHeaders
) {

  const sheet = spreadsheet.getSheetByName(sheetName);

  if (!sheet) {
    throw new Error(
      'Required worksheet is missing: ' + sheetName
    );
  }

  const values = sheet.getDataRange().getDisplayValues();

  if (
    !values ||
    values.length === 0 ||
    values[0].every(function (cell) {
      return !String(cell).trim();
    })
  ) {

    throw new Error(
      'Worksheet has no header row: ' + sheetName
    );

  }

  // Read worksheet headers
  const headers = values[0].map(function (header) {
    return String(header).trim();
  });

  // Validate required columns
  const missing = allowedHeaders.filter(function (header) {
    return headers.indexOf(header) === -1;
  });

  if (missing.length) {

    throw new Error(
      sheetName +
      ' is missing required columns: ' +
      missing.join(', ')
    );

  }

  // Create column index mapping
  const indexes = {};

  headers.forEach(function (header, index) {
    indexes[header] = index;
  });

  const output = [];

  // Process worksheet rows
  for (
    let rowIndex = 1;
    rowIndex < values.length;
    rowIndex += 1
  ) {

    const row = values[rowIndex];

    // Skip completely empty rows
    if (
      row.every(function (cell) {
        return !String(cell).trim();
      })
    ) {
      continue;
    }

    const record = {};

    // Publish only approved columns
    allowedHeaders.forEach(function (header) {

      if (
        Object.prototype.hasOwnProperty.call(
          indexes,
          header
        )
      ) {

        record[header] = row[indexes[header]];

      }

    });

    // Fail closed: publish only explicitly active records.
    if (parseBoolean_(record.active) !== true) {
      continue;
    }

    output.push(record);

  }

  return output;
}


/* =========================================
   7. BOOLEAN VALUE PARSER
========================================= */

function parseBoolean_(value) {

  const normalized = String(
    value == null ? '' : value
  ).trim().toLowerCase();

  if (
    [
      'true',
      'yes',
      'y',
      '1',
      'active',
      'available'
    ].indexOf(normalized) !== -1
  ) {
    return true;
  }

  if (
    [
      'false',
      'no',
      'n',
      '0',
      'inactive',
      'unavailable',
      ''
    ].indexOf(normalized) !== -1
  ) {
    return false;
  }

  return false;
}


/* =========================================
   8. JSON RESPONSE
========================================= */

function jsonOutput_(payload) {

  return ContentService
    .createTextOutput(
      JSON.stringify(payload)
    )
    .setMimeType(
      ContentService.MimeType.JSON
    );

}


/* =========================================
   9. SAFE ERROR MESSAGE
========================================= */

function safeErrorMessage_(error) {

  // Return configuration-oriented errors only.
  // Never expose credentials or stack traces.

  const message =
    error && error.message
      ? String(error.message)
      : 'The catalogue feed could not be generated.';

  return message.slice(0, 240);

}
