ALEYNA COLLECTIONS UPDATE
========================

This ZIP contains only the files changed for the Collections update. It is not a full project backup.

HOW TO APPLY
1. Extract this ZIP into the root folder of your existing ALEYNA project.
2. Allow Windows to merge the folders and replace the listed files.
3. Reinstall/build as usual from your existing project folder.

COLLECTION CHANGES
- Replace the former Living Room collection with TV Unit.
- Add Kitchen as a separate collection.
- Add TV Unit and Kitchen collection illustrations.
- Add English, Amharic and Tigrinya category labels.
- Keep existing Google Sheets product rows with category_id "living" working as TV Unit.
- Keep TV Unit and Kitchen visible even before the Categories worksheet is migrated.

GOOGLE SHEETS
When editing the Categories worksheet, use these IDs and slugs:
- tv-unit | tv-unit | TV Unit
- kitchen | kitchen | Kitchen

Set active to TRUE when you want the corresponding Google Sheets category row active.
Existing Products rows that still use category_id "living" are mapped to TV Unit by the updated code.
