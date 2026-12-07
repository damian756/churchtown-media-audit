export const SITE_URL = "https://www.churchtownmedia.co.uk";
export const OG_IMAGE_PATH = "/opengraph-image";
export const OG_IMAGE = `${SITE_URL}${OG_IMAGE_PATH}`;

export const SITE_NAME = "Churchtown Media";
export const SITE_TITLE = "Churchtown Media | The company behind Institrace and Well Tendered";
export const SITE_DESCRIPTION =
  "The Southport company behind Institrace, an index of what UK public bodies decide, buy and spend, and Well Tendered, bid writing for small suppliers.";

export const ABOUT_DESCRIPTION =
  "Damian Roche founded Churchtown Media in Southport. Army veteran, twenty years in programming, web development, cyber security and software architecture, and the builder of Institrace and Well Tendered.";
export const CONTACT_DESCRIPTION =
  "Write to Damian Roche at Churchtown Media. Questions about Institrace or a bid go quickest through their own sites.";

export const ORG_ID = `${SITE_URL}/#organization`;
export const PERSON_ID = `${SITE_URL}/about#founder`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const NAP = {
  name: SITE_NAME,
  legalName: "Churchtown Media Ltd",
  emailDamian: "damian@churchtownmedia.co.uk",
  telephoneDisplay: "01704 635785",
  telephone: "+441704635785",
  streetAddress: "Suite RA01, 195-197 Wood Street",
  addressLocality: "London",
  postalCode: "E17 3NU",
  addressCountry: "GB",
  companyNumber: "16960442",
  vatId: "GB511024262",
  icoNumber: "ZC124220",
} as const;

export function pageUrl(path: string): string {
  if (path === "/" || path === "") return SITE_URL;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
