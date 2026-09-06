/**
 * Content schema for the BAFC site. Every page reads from typed content files
 * under content/; components never hard-code copy.
 *
 * Text is Hebrew and copied verbatim from the original site unless a bug fix
 * was explicitly agreed on (see plan). Images are local paths under /public.
 */

/** A rich-text block used for long-form pages (service bodies, policies). */
export type RichBlock =
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "h4"; text: string }
  | { type: "p"; text: string }
  /** Paragraph with inline HTML allowed: only <strong>, <em>, <br>, <a href>. */
  | { type: "html"; html: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "image"; src: string; alt: string; width: number; height: number }
  | { type: "quote"; text: string };

export type ImageRef = {
  src: string; // e.g. "/images/M_Y08418.jpg"
  alt: string;
  width: number;
  height: number;
};

export type LinkRef = { label: string; href: string; external?: boolean };

/** One of the 12 services. */
export type Service = {
  slug: string; // Hebrew slug exactly as in the original URL, e.g. "מיסוי-קריפטו"
  title: string;
  /** One-line teaser shown on cards (services overview + home grid). */
  excerpt: string;
  /** Card photo (originally 570x406 crop). */
  image: ImageRef;
  /** Line icon shown on the card (SVG or PNG). */
  icon: ImageRef;
  /** Hero photo at the top of the detail page (if different from card image). */
  heroImage?: ImageRef;
  /** Main body, in order: paragraphs, bullet lists, inline images. */
  body: RichBlock[];
  /** Optional "שירותי המשרד" bullet list shown next to the second image. */
  highlights?: { title?: string; items: string[]; image?: ImageRef };
  /** Optional numbered feature grid ("שירותים שלנו"). */
  features?: { title?: string; subtitle?: string; items: { icon: ImageRef; title: string; text: string }[] };
  /** SEO */
  seo: { title: string; description: string };
  /** Show in the 6-card homepage grid. */
  featured?: boolean;
};

export type TeamMember = {
  slug: string; // e.g. "פליקס-בויארין"
  name: string; // e.g. 'פליקס בויארין רו"ח וכלכלן'
  role: string;
  /** Short intro paragraph under the name. */
  intro: string;
  photo: ImageRef; // portrait (originally 551x700)
  cardPhoto: ImageRef; // square-ish card crop (originally 570x553)
  specialties: string[]; // "תחומי התמחות"
  experience: string[]; // "ניסיון ופעילויות" paragraphs
  seo: { title: string; description: string };
};

export type Testimonial = {
  title: string; // industry, e.g. "הייטק לוגיסטיקה"
  company: string;
  text: string;
  rating: 1 | 2 | 3 | 4 | 5;
};

export type PressItem = {
  url: string;
  title: string;
  source: string; // e.g. 'בויארין אמסלם ושות\' רו"ח ישראל היום'
  image?: ImageRef;
};

export type JobPost = {
  title: string;
  paragraphs: string[];
  image?: ImageRef;
};

export type PageSeo = { title: string; description: string };
