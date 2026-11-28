import mission from "../data/mission.json";
import { faqs } from "../data/faq";

export const SITE_NAME = "PAINANI-1 · Painan Rewind";
export const DEFAULT_TITLE = "PAINANI-1 · Primer nanosatélite mexicano | Archivo";
export const DEFAULT_DESCRIPTION =
  "Painani-1 fue el primer nanosatélite mexicano, un CubeSat 3U del CICESE y la SEDENA. Revive su misión: órbita 3D, telemetría real, fotos SAT e hitos.";
export const DEFAULT_IMAGE_ALT =
  "Render 3D del nanosatélite PAINANI-1 sobre un fondo espacial oscuro";
export const DEFAULT_IMAGE_PATH = "og-image.jpg";

/** Fecha de la última revisión editorial del contenido. */
export const CONTENT_LAST_MODIFIED = "2026-11-27";

type SchemaNode = Record<string, unknown>;

interface PageSchemaInput {
  /** URL absoluta de la página, sin hash ni query. */
  pageUrl: string;
  title: string;
  description: string;
  /** URL absoluta de la imagen social (1200 × 630 recomendado). */
  imageUrl: string;
  imageAlt: string;
}

/**
 * Construye un grafo JSON-LD con las entidades que describen la página:
 * sitio, página, organización, autor, satélite, video y preguntas frecuentes.
 *
 * Se usa `@graph` para que las entidades se referencien entre sí con `@id`
 * en lugar de duplicar datos, que es la forma recomendada por schema.org.
 */
export function buildPageSchema({
  pageUrl,
  title,
  description,
  imageUrl,
  imageAlt,
}: PageSchemaInput): SchemaNode {
  const websiteId = `${pageUrl}#website`;
  const webpageId = `${pageUrl}#webpage`;
  const organizationId = `${pageUrl}#cicese`;
  const artsId = `${pageUrl}#arts`;
  const authorId = `${pageUrl}#author`;
  const satelliteId = `${pageUrl}#painani-1`;
  const imageId = `${pageUrl}#primaryimage`;
  const videoId = `${pageUrl}#video`;
  const faqId = `${pageUrl}#faq`;

  const sources = mission.sources.map((source) => source.url);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: pageUrl,
        name: SITE_NAME,
        description,
        inLanguage: "es-MX",
        author: { "@id": authorId },
        publisher: { "@id": authorId },
      },
      {
        "@type": "Organization",
        "@id": organizationId,
        name: "CICESE",
        alternateName:
          "Centro de Investigación Científica y de Educación Superior de Ensenada",
        url: "https://www.cicese.edu.mx/",
        sameAs: ["https://www.cicese.edu.mx/", "https://arts.cicese.mx/"],
      },
      {
        "@type": "Organization",
        "@id": artsId,
        name: "ARTS · CICESE",
        alternateName:
          "Grupo de Investigación Avanzada en Sistemas de Telecomunicaciones",
        url: "https://arts.cicese.mx/",
        parentOrganization: { "@id": organizationId },
      },
      {
        "@type": "Person",
        "@id": authorId,
        name: "Adrian Neftali Sanchez",
        url: "https://www.linkedin.com/in/adrian-neftali-sanchez/",
        jobTitle: "Miembro de la misión PAINANI-1",
        affiliation: { "@id": artsId },
      },
      {
        "@type": "WebPage",
        "@id": webpageId,
        url: pageUrl,
        name: title,
        description,
        inLanguage: "es-MX",
        dateModified: CONTENT_LAST_MODIFIED,
        isPartOf: { "@id": websiteId },
        about: { "@id": satelliteId },
        primaryImageOfPage: { "@id": imageId },
        author: { "@id": authorId },
        video: { "@id": videoId },
        hasPart: { "@id": faqId },
        keywords: [
          "PAINANI-1",
          "Painani 1",
          "primer nanosatélite mexicano",
          "CubeSat 3U",
          "CICESE",
          "SEDENA",
          "UDEFA",
          "telemetría satelital",
          "fotos satelitales de México",
        ],
      },
      {
        "@type": "ImageObject",
        "@id": imageId,
        url: imageUrl,
        contentUrl: imageUrl,
        width: 1200,
        height: 630,
        caption: imageAlt,
        creditText: "CICESE · PAINANI-1",
        creator: { "@id": artsId },
      },
      {
        // `Product` se descartó a propósito: Google exige `offers`, `review` o
        // `aggregateRating` para ese tipo y el satélite no está a la venta.
        // `Thing` + `additionalType` (satélite artificial en Wikidata) describe
        // la entidad sin generar un rich result de producto incompleto.
        "@type": "Thing",
        "@id": satelliteId,
        additionalType: "https://www.wikidata.org/wiki/Q26540",
        name: mission.name,
        alternateName: ["Painani 1", "PAINANI-I", "Nanosatélite PAINANI-1"],
        description: mission.summary,
        image: imageUrl,
        category: "Nanosatélite 3U CubeSat",
        additionalProperty: mission.quickFacts.map((fact) => ({
          "@type": "PropertyValue",
          name: fact.label,
          value: fact.value,
        })),
        subjectOf: sources.map((url) => ({ "@type": "WebPage", url })),
      },
      {
        "@type": "VideoObject",
        "@id": videoId,
        name: mission.launchVideo.title,
        description: mission.launchVideo.description,
        thumbnailUrl: `https://i.ytimg.com/vi/${mission.launchVideo.youtubeId}/maxresdefault.jpg`,
        embedUrl: `https://www.youtube-nocookie.com/embed/${mission.launchVideo.youtubeId}`,
        url: `https://www.youtube.com/watch?v=${mission.launchVideo.youtubeId}`,
        uploadDate: "2019-10-02T11:32:14-07:00",
        publisher: { "@id": organizationId },
        isPartOf: { "@id": webpageId },
      },
      {
        "@type": "FAQPage",
        "@id": faqId,
        isPartOf: { "@id": webpageId },
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };
}
