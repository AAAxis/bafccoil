import { site } from "@/content/site";
import { routes } from "@/content/nav";
import { services } from "@/content/services";
import { team } from "@/content/team";
import { home } from "@/content/home";

export const dynamic = "force-static";

/** llms.txt — a concise, machine-readable overview of the site for AI agents (https://llmstxt.org). */
export function GET() {
  const abs = (p: string) => `${site.url}${encodeURI(p)}`;
  const lines = [
    `# ${site.name} (BAFC)`,
    "",
    `> ${site.description}. משרד רואי חשבון ושירותי ניהול כספים דיגיטליים, ${site.address.city}, ישראל.`,
    "",
    home.welcome.text,
    "",
    "## שירותים",
    "",
    ...services.map((s) => `- [${s.title}](${abs(routes.service(s.slug))}): ${s.excerpt}`),
    "",
    "## צוות",
    "",
    ...team.map((m) => `- [${m.name}](${abs(routes.member(m.slug))}): ${m.role}`),
    "",
    "## עמודים",
    "",
    `- [אודות](${abs(routes.about)}): על המשרד, שיטת העבודה הדיגיטלית והצוות`,
    `- [שירותי משרד](${abs(routes.services)}): כל השירותים`,
    `- [יצירת קשר](${abs(routes.contact)}): טלפונים, מיילים, כתובת ומפה`,
    `- [דרושים](${abs(routes.careers)}): משרות פתוחות`,
    `- [מדברים עלינו ברשת](${abs(routes.press)}): אזכורים בתקשורת`,
    `- [הצהרת פרטיות](${abs(routes.privacy)})`,
    `- [הצהרת נגישות](${abs(routes.accessibility)})`,
    "",
    "## יצירת קשר",
    "",
    `- כתובת: ${site.address.full}`,
    `- טלפון: ${site.phone.display} (WhatsApp: ${site.whatsapp.url})`,
    `- אימייל: ${site.email}`,
    `- שעות קבלה: ${site.hours.map((h) => `${h.days} ${h.time}`).join(", ")}`,
    "",
    "## Optional",
    "",
    `- [Sitemap](${site.url}/sitemap.xml)`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "content-type": "text/plain; charset=utf-8" } });
}
