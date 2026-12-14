# ALEYNA Contact Page Update

The existing contact-page hero and its heading were kept unchanged. The content below the hero was updated to follow the user-provided reference layout and ALEYNA brand colors.

## Included below the existing header
- Four centered contact cards: Call Us, WhatsApp, Email, and Location.
- A social-media section with Facebook, Instagram, TikTok, and Telegram entries.
- The existing inquiry form and furniture-design call-to-action are preserved below the new contact and social sections.
- Contact cards and social entries become clickable when valid values are configured in `src/config/business.ts`.
- English, Amharic, and Tigrinya labels and messages were updated.

## Business details to configure before launch
The supplied project currently has no verified phone, WhatsApp, email, street address, map URL, or social-profile URLs. The page therefore displays the existing configured city/region/country (`Mekelle, Tigray, Ethiopia`) and clear “coming soon” messages for missing channels. The example phone number, email, and street address shown in the reference image were not copied because they belong to another business.

Edit `src/config/business.ts` to enter ALEYNA's verified public details.

## Verification
The changed TSX and locale files were checked for TypeScript/JavaScript syntax using the installed TypeScript transpiler. The existing header markup was compared with the previously supplied project and is unchanged. A full Next.js typecheck/build was not run because project dependencies are not installed in this workspace.
