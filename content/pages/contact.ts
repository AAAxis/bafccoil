import type { ImageRef, PageSeo } from "../types";

export const contactPage: {
  seo: PageSeo;
  image: ImageRef;
  emails: { title: string; items: string[] };
  phones: { title: string; items: { label: string; phone: string }[] };
  map: { title: string; address: string; embedUrl?: string };
  form: { title: string; text: string };
  cta: { title: string; phoneLabel: string; phone: string; emailLabel: string; email: string };
} = {
  seo: {
    title: "יצירת קשר - בויארין אמסלם ושות רו\"ח",
    description:
      "מייל לקבלת מידע felix@bafc.co.il office@bafc.co.il dudi@bafc.co.il מספר טלפון של משרד 0508950112 Felix 0525822546 Dudi מפת הגעה מצדה 9 בני ברק , מגדלי ב.ס.ר 3 קומה 11 טופס יצירת קשר נא להתקשר או לשלוח מייל לטופס יצירת קשר ונשמח לעמוד לרשותך.",
  },
  image: { src: "/images/M_Y06535.jpg", alt: "M_Y06535", width: 4092, height: 2733 },
  emails: {
    title: "מייל לקבלת מידע",
    items: ["felix@bafc.co.il", "office@bafc.co.il", "dudi@bafc.co.il"],
  },
  phones: {
    title: "מספר טלפון של משרד",
    items: [
      { label: "Felix", phone: "0508950112" },
      { label: "Dudi", phone: "0525822546" },
    ],
  },
  // The original page had no embedded map (no iframe in the source), so embedUrl is omitted.
  map: {
    title: "מפת הגעה",
    address: "מצדה 9 בני ברק , מגדלי ב.ס.ר 3 קומה 11",
  },
  form: {
    title: "טופס יצירת קשר",
    text: "נא להתקשר או לשלוח מייל לטופס יצירת קשר ונשמח לעמוד לרשותך.",
  },
  cta: {
    title: "לשיחת ייעוץ צרו קשר",
    phoneLabel: "דברו אתנו",
    phone: "0508950112",
    emailLabel: "אימייל ליצירת קשר",
    // Original had "office@bafc.com" (typo); agreed fix to the real domain.
    email: "office@bafc.co.il",
  },
};
