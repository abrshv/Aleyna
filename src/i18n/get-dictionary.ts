import type { Locale } from "./config";
import { en, type Dictionary } from "./dictionaries/en";
import { am } from "./dictionaries/am";
import { ti } from "./dictionaries/ti";

const dictionaries: Record<Locale, Dictionary> = { en, am, ti };
export const getDictionary = (locale: Locale): Dictionary => dictionaries[locale];
