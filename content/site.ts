/** Site-wide facts: identity, contact details, socials, third-party IDs. */
export const site = {
  name: 'בויארין אמסלם ושות רו"ח',
  shortName: "BAFC",
  legalName: "בויארין אמסלם ושות'",
  tagline: "Next Generation of Accounting",
  url: "https://bafc.co.il",
  /** Title suffix used by the original site: "<page> - בויארין אמסלם ושות רו"ח" */
  titleSuffix: ' - בויארין אמסלם ושות רו"ח',
  description:
    'בויארין אמסלם ושות רו"ח - מתגאה להציג שירות דיגיטלי חדשני ללא נייר וללא הגעה פיזית למשרדים',
  locale: "he_IL",
  address: {
    full: "מצדה 9, קומה 11 מגדלי ב.ס.ר 3, בני ברק",
    street: "מצדה 9",
    floor: "קומה 11, מגדלי ב.ס.ר 3",
    city: "בני ברק",
    mapsUrl: "https://maps.google.com/?q=מצדה+9+בני+ברק",
  },
  phone: { display: "050-8950112", tel: "+972508950112" },
  phones: [
    { label: "פליקס", display: "0508950112", tel: "+972508950112" },
    { label: "דודי", display: "0525822546", tel: "+972525822546" },
  ],
  fax: "0747620775",
  email: "office@bafc.co.il",
  emails: ["felix@bafc.co.il", "office@bafc.co.il", "dudi@bafc.co.il"],
  hours: [
    { days: "א'-ה'", time: "10:00-18:00" },
    { days: "ו'", time: "10:00-14:00" },
  ],
  whatsapp: { number: "972508950112", url: "https://wa.me/972508950112" },
  socials: [
    { name: "Facebook", key: "facebook", href: "https://www.facebook.com/BAFinanceConsulting" },
    { name: "LinkedIn", key: "linkedin", href: "https://www.linkedin.com/in/felix-boiarin-cpa-71154764/" },
    { name: "YouTube", key: "youtube", href: "https://www.youtube.com/channel/UCZvr67A9eamFXFqJWj-9c9A/videos" },
    { name: "Instagram", key: "instagram", href: "https://www.instagram.com/b.a_finance_consulting/" },
  ] as const,
  logo: { src: "/images/logo-bafc.svg", width: 500, height: 500, alt: 'בויארין אמסלם ושות רו"ח' },
  footerLogo: { src: "/images/fbcpa-logo.png", width: 270, height: 70, alt: "Boiarin & Amsalem Accounting Services" },
  videos: {
    youtubeId: "CXhV_nUBsW8",
    youtubeTitle: "בויארין פליקס משרד רואי חשבון - B-Accounting services",
    intro: "/video/bafc-intro.mp4",
    introPoster: "/images/LOGO-FINAL-BACF.svg",
  },
  thirdParty: {
    googleTagIds: ["GT-M3K37F2", "AW-742971268"],
    continuallyAppId: "wxky48v9qypg",
    enableAccessibilitySrc: "https://cdn.enable.co.il/licenses/enable-L1556376lngv8yi1-1122-37441/init.js",
    googleSiteVerification: "5866dxA0njmPeDFlvMVq9BeLx2VL8402EwrTZg2sJf8",
  },
  credit: { label: "סטודיו Noka - פתרונות אינטרנט חכמים לעסקים", href: "https://noka.co.il" },
  copyright: 'כל הזכויות שמורות בויארין אמסלם ושות רו"ח',
} as const;

export type SocialKey = (typeof site.socials)[number]["key"];
