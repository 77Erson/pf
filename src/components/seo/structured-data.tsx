import { safeJsonLd } from "@/lib/security";
import {
  generateOrganizationSchema,
  generatePersonSchema,
  generateWebsiteSchema,
} from "@/lib/schema";

/** Renders one JSON-LD block. Server component: the data is in the HTML crawlers receive. */
export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(data) }} />;
}

/** Site-wide entity graph: the studio, its founder and the website. */
export function StructuredData() {
  return (
    <>
      <JsonLd data={generateOrganizationSchema()} />
      <JsonLd data={generatePersonSchema()} />
      <JsonLd data={generateWebsiteSchema()} />
    </>
  );
}
