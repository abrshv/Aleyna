-- ALEYNA catalogue migration
-- Removes product specification columns no longer used by the application.
-- WARNING: values stored in these columns will be permanently deleted.
-- Back up the database before running this migration.
--
-- Run this once in phpMyAdmin against the aleyna_catalogue database.

ALTER TABLE `products`
  DROP COLUMN `material_en`,
  DROP COLUMN `material_am`,
  DROP COLUMN `material_ti`,
  DROP COLUMN `color_en`,
  DROP COLUMN `color_am`,
  DROP COLUMN `color_ti`,
  DROP COLUMN `dimensions`;
