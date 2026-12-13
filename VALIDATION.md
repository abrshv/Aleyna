# Validation against the API response you shared

Your latest feed contains four `madeToOrderDesigns` rows:

- D002 `upholstered-platform-bed` - valid
- D003 `modern-dining-table` - valid
- D004 `sliding-door-wardrobe` - valid
- one row with empty `id`, `slug`, and names - invalid and excluded

The normalizer fixture test passed with exactly 3 valid designs, in `sort_order` order. Beds map to the Bedroom filter, Dining Tables to Dining, and Wardrobes to Storage.

The three valid records currently have blank `image_url` and `gallery_urls`. They will still appear as cards with their text/specifications, but the image area will show a neutral placeholder until you add actual public image URLs to those sheet rows.
