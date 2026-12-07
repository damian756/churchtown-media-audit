/**
 * What Churchtown Media says about Well Tendered, in one place. The words follow Well Tendered's own pages
 * (C:\Projects\welltendered). Everything in this file renders on the site: no em dashes.
 */

export const WELLTENDERED_URL = "https://www.welltendered.co.uk";
export const WELLTENDERED_CONTACT_URL = `${WELLTENDERED_URL}/contact`;

/** When Well Tendered opened (its site went live on 7 December 2026). */
export const WELLTENDERED_OPENED = "December 2026";

export const WELLTENDERED_SAYS =
  "Bid writing for small UK suppliers. We read the invitation, write the bid and fill in every form. You tick, sign and send.";

/**
 * One real bid, the one Well Tendered's own home page and case study tell: Alotek's quote for seven bus shelters in
 * Abergele. The buyer's invitation ran to 26 pages; the client was given one sheet to tick and sign. Alex Thomas of
 * Alotek agreed to the case study on 7 December 2026.
 */
export const HOME_BID = {
  title: "Seven bus shelters for Abergele",
  client: "Alotek",
  from: { figure: "26 pages", label: "To read" },
  to: { figure: "1 sheet", label: "To tick and sign" },
} as const;

/** Well Tendered's lowest price, before VAT, as its offer.json states it; used only if that file cannot be read. */
const FROM_PRICE = 249;

/**
 * The "from" price, read from Well Tendered's own offer.json (the file its pages, and Institrace's card, are checked
 * against), kept for six hours. A price change there reaches this site by itself.
 */
export async function wellTenderedFromPrice(): Promise<number> {
  try {
    const res = await fetch(`${WELLTENDERED_URL}/offer.json`, {
      next: { revalidate: 21600 },
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) return FROM_PRICE;
    const offer = (await res.json()) as { currency?: unknown; pricesIncludeVat?: unknown; fromPrice?: unknown };
    const price = offer.fromPrice;
    if (offer.currency !== "GBP" || offer.pricesIncludeVat !== false) return FROM_PRICE;
    return typeof price === "number" && Number.isInteger(price) && price > 0 && price < 100000 ? price : FROM_PRICE;
  } catch {
    return FROM_PRICE;
  }
}
