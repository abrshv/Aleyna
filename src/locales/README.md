# Translation files

| File | Language | Status |
|---|---|---|
| `en.ts` | English | Source of truth. Defines every key and the `Dictionary` type. |
| `am.ts` | Amharic (አማርኛ) | DRAFT, not reviewed by a native speaker |
| `ti.ts` | Tigrinya (ትግርኛ) | DRAFT, not reviewed by a native speaker |

## How to review or edit
1. Open `am.ts` or `ti.ts`. The structure matches `en.ts` exactly (same section and key names).
2. Change only the quoted text on the right of each key. Keep `{count}` and `{min}`: they are replaced by numbers.
3. A key that is left out, or set to `""`, shows the English text instead. Nothing breaks.
4. Run `npm run i18n:check` to list keys still missing in a language, and `npm test` to verify.

## Terms the reviewers should look at first
- Category names (`categories.*`): especially Tigrinya `accessories` (ኣጸብቓታት), `chairs` and `wardrobes`.
- Hero headline (`hero.titleLine1` + `titleLine2`): written as natural phrases, not word for word.
- `nav.custom` (custom-made), `values.*` (brand positioning), form validation messages (`form.errors.*`).
- Product sample descriptions live in `src/data/products.ts` (temporary sample data).

Do not describe these files as professionally reviewed until that has actually happened.
