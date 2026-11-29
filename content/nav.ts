/** Route paths use the decoded Hebrew slugs so URLs stay identical to the old site. */
export const routes = {
  home: "/",
  about: "/אודות",
  services: "/שירותי-משרד",
  service: (slug: string) => `/שירותים/${slug}`,
  team: "/צוות",
  member: (slug: string) => `/צוות/${slug}`,
  contact: "/יצירת-קשר",
  careers: "/דרושים",
  press: "/מדברים-עלינו-ברשת",
  privacy: "/הצהרת-פרטיות",
  accessibility: "/הצהרת-נגישות",
  accounter: "/accounter/",
  contactForm: "/#home-contact-form",
} as const;

export type NavItem = { label: string; href?: string; children?: { label: string; href: string }[] };

export const mainNav: NavItem[] = [
  { label: "Accounter", href: routes.accounter },
  { label: "ראשי", href: routes.home },
  { label: "אודות", href: routes.about },
  { label: "שירותי משרד", href: routes.services },
  { label: "דרושים", href: routes.careers },
  { label: "יצירת קשר", href: routes.contact },
  { label: "מדברים עלינו", href: routes.press },
  {
    label: "תנאים ומדיניות",
    children: [
      { label: "הצהרת פרטיות", href: routes.privacy },
      { label: "הצהרת נגישות", href: routes.accessibility },
    ],
  },
];

export const footerNav = [
  { label: "ראשי", href: routes.home },
  { label: "אודות", href: routes.about },
  { label: "שירותי משרד", href: routes.services },
  { label: "הצהרת נגישות", href: routes.accessibility },
];

export const ctaLabel = "קבלת ייעוץ";
