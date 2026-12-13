// lib/generateSchemas.js
// One JSON-LD block per tool page: a single @graph whose nodes reference each other by @id.
import { extractText } from "./extractText";

const SITE_URL = "https://pdflinx.com";

// howToSteps ([{ title, desc }]) and faqs ([{ q, a }]) should be the same data the page renders.
export function generateSchemas(pageData, { howToSteps, faqs } = {}) {
  const url = pageData.canonical; // seoData mein already full URL hai
  const name = pageData.h1 || pageData.title;
  const ref = (part) => ({ "@id": `${url}#${part}` });
  const steps = howToSteps || (pageData.howItWorks || []).map((text) => ({ title: text, desc: text }));

  const graph = [
    {
      "@type": "WebPage",
      ...ref("webpage"),
      url,
      name,
      description: pageData.description,
      isPartOf: { "@type": "WebSite", "@id": `${SITE_URL}/#website`, name: "PDF Linx", url: SITE_URL },
      breadcrumb: ref("breadcrumb"),
      mainEntity: ref("app"),
    },
    {
      "@type": "BreadcrumbList",
      ...ref("breadcrumb"),
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name, item: url },
      ],
    },
    {
      "@type": "WebApplication",
      ...ref("app"),
      name,
      url,
      description: pageData.description,
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Web Browser",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      publisher: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: "PDF Linx", url: SITE_URL },
      mainEntityOfPage: ref("webpage"),
    },
  ];

  if (steps.length) {
    graph.push({
      "@type": "HowTo",
      ...ref("howto"),
      name: `How to use ${name}`,
      about: ref("app"),
      step: steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.title, text: s.desc })),
    });
  }

  if (faqs?.length) {
    graph.push({
      "@type": "FAQPage",
      ...ref("faq"),
      about: ref("app"),
      isPartOf: ref("webpage"),
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: extractText(f.a) },
      })),
    });
  }

  return [{ "@context": "https://schema.org", "@graph": graph }];
}
