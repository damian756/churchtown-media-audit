import { INSTITRACE_SAYS, INSTITRACE_URL } from "./institrace";
import { WELLTENDERED_SAYS, WELLTENDERED_URL } from "./welltendered";
import {
  ABOUT_DESCRIPTION,
  CONTACT_DESCRIPTION,
  NAP,
  OG_IMAGE,
  ORG_ID,
  PERSON_ID,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
  WEBSITE_ID,
  pageUrl,
} from "./site";

function postalAddress() {
  return {
    "@type": "PostalAddress",
    streetAddress: NAP.streetAddress,
    addressLocality: NAP.addressLocality,
    postalCode: NAP.postalCode,
    addressCountry: NAP.addressCountry,
  };
}

export function organizationNode() {
  return {
    "@type": ["Organization", "ProfessionalService"],
    "@id": ORG_ID,
    name: NAP.name,
    legalName: NAP.legalName,
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    logo: {
      "@type": "ImageObject",
      url: OG_IMAGE,
      width: 1200,
      height: 630,
    },
    image: OG_IMAGE,
    email: NAP.emailDamian,
    telephone: NAP.telephone,
    address: postalAddress(),
    areaServed: { "@type": "Country", name: "United Kingdom" },
    founder: { "@id": PERSON_ID },
    vatID: NAP.vatId,
    taxID: NAP.companyNumber,
    sameAs: [
      "https://www.linkedin.com/in/damian-roche/",
      INSTITRACE_URL,
      "https://find-and-update.company-information.service.gov.uk/company/16960442",
    ],
    /** The two businesses the company owns and runs, each on its own site. */
    brand: [
      { "@type": "Brand", name: "Institrace", url: INSTITRACE_URL },
      { "@type": "Brand", name: "Well Tendered", url: WELLTENDERED_URL },
    ],
    knowsAbout: [
      "UK council and NHS papers",
      "Public sector tenders and contracts",
      "Bid writing for public sector tenders",
      "Institrace",
      "Well Tendered",
    ],
  };
}

export function personNode() {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: "Damian Roche",
    jobTitle: "Founder",
    description:
      "Founder of Churchtown Media Ltd, which runs Institrace and Well Tendered. Army veteran with twenty years in programming, web development, cyber security and software architecture.",
    knowsAbout: ["Software architecture", "Web development", "Cyber security", "Public sector tenders and contracts"],
    worksFor: { "@id": ORG_ID },
    url: pageUrl("/about"),
    image: `${SITE_URL}/images/about/damian-rspb-marshside.webp`,
    email: NAP.emailDamian,
    telephone: NAP.telephone,
    address: postalAddress(),
    sameAs: [
      "https://www.linkedin.com/in/damian-roche/",
      "https://github.com/damian756",
      INSTITRACE_URL,
    ],
  };
}

export function websiteNode() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    inLanguage: "en-GB",
    publisher: { "@id": ORG_ID },
  };
}

export function siteGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [organizationNode(), personNode(), websiteNode()],
  };
}

export function webPageGraph(opts: {
  path: string;
  name: string;
  description: string;
  type?: string;
  extra?: Record<string, unknown>;
}) {
  const url = pageUrl(opts.path);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": opts.type ?? "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: opts.name,
        description: opts.description,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORG_ID },
        inLanguage: "en-GB",
        publisher: { "@id": ORG_ID },
        ...opts.extra,
      },
    ],
  };
}

/**
 * The home page: the page itself and the two businesses it shows, Institrace and Well Tendered, each provided by the
 * company (7 Dec 2026). The section they sit in keeps the id "services", where the old addresses still land.
 */
export function homeGraph() {
  const url = SITE_URL;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}/#webpage`,
        url,
        name: SITE_TITLE,
        description: SITE_DESCRIPTION,
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORG_ID },
        inLanguage: "en-GB",
        publisher: { "@id": ORG_ID },
      },
      {
        "@type": "WebApplication",
        "@id": `${url}/#institrace`,
        name: "Institrace",
        url: INSTITRACE_URL,
        description: INSTITRACE_SAYS,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Any",
        provider: { "@id": ORG_ID },
      },
      {
        "@type": "Service",
        "@id": `${url}/#welltendered`,
        name: "Well Tendered",
        serviceType: "Bid writing",
        url: WELLTENDERED_URL,
        description: WELLTENDERED_SAYS,
        areaServed: { "@type": "Country", name: "United Kingdom" },
        provider: { "@id": ORG_ID },
      },
    ],
  };
}

export function aboutGraph() {
  const url = pageUrl("/about");
  return webPageGraph({
    path: "/about",
    name: "About Damian Roche",
    description: ABOUT_DESCRIPTION,
    type: "ProfilePage",
    extra: { mainEntity: { "@id": PERSON_ID }, url },
  });
}

export function contactGraph() {
  return webPageGraph({
    path: "/contact",
    name: "Contact",
    description: CONTACT_DESCRIPTION,
    type: "ContactPage",
    extra: { mainEntity: { "@id": ORG_ID } },
  });
}
