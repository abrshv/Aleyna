-- ALEYNA furniture catalogue database
-- Import this file into the database created in Plesk.
-- Import categories before products when importing CSV data.
-- Public website queries never select products.price_etb.

CREATE TABLE IF NOT EXISTS categories (
  id VARCHAR(64) NOT NULL,
  slug VARCHAR(120) NOT NULL,
  name_en VARCHAR(255) NOT NULL,
  name_am VARCHAR(255) NULL,
  name_ti VARCHAR(255) NULL,
  image_url VARCHAR(2048) NULL,
  active TINYINT(1) NOT NULL DEFAULT 0,
  sort_order INT NOT NULL DEFAULT 999,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_categories_slug (slug),
  KEY idx_categories_active_order (active, sort_order)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS products (
  id VARCHAR(80) NOT NULL,
  slug VARCHAR(160) NOT NULL,
  name_en VARCHAR(255) NOT NULL,
  name_am VARCHAR(255) NULL,
  name_ti VARCHAR(255) NULL,
  category_id VARCHAR(64) NOT NULL,
  description_en TEXT NULL,
  description_am TEXT NULL,
  description_ti TEXT NULL,
  price_etb DECIMAL(12,2) NULL COMMENT 'Internal management only; never returned by the public catalogue query.',
  image_url VARCHAR(2048) NULL,
  gallery_urls TEXT NULL COMMENT 'Pipe-separated HTTPS URLs or a JSON string array.',
  material_en VARCHAR(255) NULL,
  material_am VARCHAR(255) NULL,
  material_ti VARCHAR(255) NULL,
  color_en VARCHAR(255) NULL,
  color_am VARCHAR(255) NULL,
  color_ti VARCHAR(255) NULL,
  dimensions VARCHAR(255) NULL,
  featured TINYINT(1) NOT NULL DEFAULT 0,
  available TINYINT(1) NULL DEFAULT NULL,
  active TINYINT(1) NOT NULL DEFAULT 0,
  sort_order INT NOT NULL DEFAULT 999,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_products_slug (slug),
  KEY idx_products_active_order (active, sort_order),
  KEY idx_products_category_active (category_id, active),
  KEY idx_products_featured_active (featured, active),
  CONSTRAINT fk_products_category
    FOREIGN KEY (category_id) REFERENCES categories (id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS made_to_order_designs (
  id VARCHAR(80) NOT NULL,
  slug VARCHAR(160) NOT NULL,
  name_en VARCHAR(255) NOT NULL,
  name_am VARCHAR(255) NULL,
  name_ti VARCHAR(255) NULL,
  description_en TEXT NULL,
  description_am TEXT NULL,
  description_ti TEXT NULL,
  image_url VARCHAR(2048) NULL,
  gallery_urls TEXT NULL COMMENT 'Pipe-separated HTTPS URLs or a JSON string array.',
  material_en VARCHAR(255) NULL,
  material_am VARCHAR(255) NULL,
  material_ti VARCHAR(255) NULL,
  color_en VARCHAR(255) NULL,
  color_am VARCHAR(255) NULL,
  color_ti VARCHAR(255) NULL,
  dimensions_en VARCHAR(255) NULL,
  dimensions_am VARCHAR(255) NULL,
  dimensions_ti VARCHAR(255) NULL,
  lead_time_en VARCHAR(255) NULL,
  lead_time_am VARCHAR(255) NULL,
  lead_time_ti VARCHAR(255) NULL,
  available_for_order TINYINT(1) NOT NULL DEFAULT 0,
  active TINYINT(1) NOT NULL DEFAULT 0,
  sort_order INT NOT NULL DEFAULT 999,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_made_to_order_slug (slug),
  KEY idx_designs_active_order (active, available_for_order, sort_order)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
