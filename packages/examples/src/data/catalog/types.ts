/* =============================================================
   Novix Components catalog — data contract.
   Every variant is authored once as an HTML string that uses only
   Tailwind utilities + the project's semantic colour tokens. The
   same string drives the live preview, the HTML tab and (through
   htmlToJsx) the React tab, so preview and code never drift.
   ============================================================= */

export type CatalogVariant = {
  /** Human label, e.g. "Primary sizes". */
  name: string;
  /** Static HTML using Tailwind classes and semantic tokens only. */
  html: string;
  /** "center" = small component centred in the frame; "full" = full-width section. */
  layout?: "center" | "full";
  /** Recently added variant — shows a "New" pill on its card. */
  isNew?: boolean;
};

export type CatalogEntry = {
  slug: string;
  name: string;
  description: string;
  variants: CatalogVariant[];
  /** Recently added — shows a "New" pill in the sidebar and overview. */
  isNew?: boolean;
};

export type CatalogGroup = {
  key: string;
  title: string;
  description: string;
  entries: CatalogEntry[];
};
