import { getCatalogueCategories, getCatalogueData } from "@/lib/sheets/catalogue";

export { getCatalogueData };
export async function getCategories() {
  return getCatalogueCategories();
}
