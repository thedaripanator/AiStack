import { getKind } from "./taxonomy";
import type { Kind, Resource, SourceId } from "./types";

/** Everything a card needs, small enough to send to the client. */
export interface CardData {
  kind: Kind;
  slug: string;
  title: string;
  summary: string;
  category: string;
  categoryName: string;
  tags: string[];
  source: SourceId;
  added: string;
  featured: boolean;
  /** What the card's preview area shows. */
  preview: CardPreview;
}

export type CardPreview =
  | { type: "live" }
  | { type: "html"; page?: boolean }
  | { type: "text"; label: string; body: string; mono: boolean };

/** Drop YAML frontmatter and leading blank lines so previews start with real content. */
function stripFrontmatter(text: string) {
  return text.replace(/^---\n[\s\S]*?\n---\n/, "").replace(/^\s+/, "");
}

const clip = (text: string, n = 260) => (text.length > n ? text.slice(0, n).trimEnd() + "…" : text);

function previewFor(r: Resource): CardPreview {
  switch (r.kind) {
    case "components":
      return r.html != null ? { type: "html", page: r.category === "blocks" } : { type: "live" };
    case "prompts":
      return { type: "text", label: "Prompt", body: clip(r.prompt), mono: false };
    case "agents":
      return { type: "text", label: `${r.slug}.md`, body: clip(stripFrontmatter(r.content)), mono: true };
    case "rules":
      return { type: "text", label: r.filename.split("/").pop() ?? r.filename, body: clip(stripFrontmatter(r.content)), mono: true };
  }
}

export function toCard(r: Resource): CardData {
  const cat = getKind(r.kind)?.categories.find((c) => c.id === r.category);
  return {
    kind: r.kind,
    slug: r.slug,
    title: r.title,
    summary: r.summary,
    category: r.category,
    categoryName: cat?.name ?? r.category,
    tags: r.tags.slice(0, 4),
    source: r.source,
    added: r.added,
    featured: !!r.featured,
    preview: previewFor(r),
  };
}
