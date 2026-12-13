import { describe, expect, it } from "vitest";
import {
  getFulfillmentType,
  getInStockProducts,
  getMadeToOrderProducts,
} from "../src/lib/catalogue/fulfillment";

const products = [
  { id: "P001", fulfillment_type: "in_stock" },
  { id: "P002", fulfillment_type: "made_to_order" },
  { id: "P003", fulfillment_type: "both" },
  { id: "P004", fulfillment_type: "" },
  { id: "P005" },
];

describe("fulfillment catalogue filtering", () => {
  it("normalizes valid and legacy values", () => {
    expect(getFulfillmentType("made to order")).toBe("made_to_order");
    expect(getFulfillmentType("BOTH")).toBe("both");
    expect(getFulfillmentType(undefined)).toBe("in_stock");
    expect(getFulfillmentType("unknown")).toBe("in_stock");
  });

  it("keeps ready-stock and both products in the store catalogue", () => {
    expect(getInStockProducts(products).map((item) => item.id)).toEqual([
      "P001", "P003", "P004", "P005",
    ]);
  });

  it("shows made-to-order and both products in the design catalogue", () => {
    expect(getMadeToOrderProducts(products).map((item) => item.id)).toEqual([
      "P002", "P003",
    ]);
  });
});
