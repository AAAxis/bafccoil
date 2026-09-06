"use server";

import { Resend } from "resend";
import { z } from "zod";
import { site } from "@/content/site";
import { home } from "@/content/home";

const schema = z.object({
  name: z.string().trim().min(2, home.form.invalidName).max(100),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[\d\s()-]{7,20}$/, home.form.invalidPhone),
  email: z.string().trim().email(home.form.invalidEmail).max(200).or(z.literal("")),
  message: z.string().trim().max(3000),
  website: z.string().max(0).optional(), // honeypot
});

export type ContactState = { status: "idle" | "success" | "error"; errors?: Partial<Record<"name" | "phone" | "email" | "message", string>>; message?: string };

const escape = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function sendContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const raw = Object.fromEntries(["name", "phone", "email", "message", "website"].map((k) => [k, String(formData.get(k) ?? "")]));
  const parsed = schema.safeParse(raw);
  if (!parsed.success) {
    const errors: ContactState["errors"] = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof typeof errors;
      if (key && !errors[key]) errors[key] = issue.message;
    }
    return { status: "error", errors, message: undefined };
  }
  const data = parsed.data;
  if (data.website) return { status: "success" }; // bot: pretend success, send nothing

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("RESEND_API_KEY is not set; contact form submission dropped:", { name: data.name, phone: data.phone });
    return { status: "error", message: home.form.error };
  }

  try {
    const resend = new Resend(apiKey);
    const to = process.env.CONTACT_TO ?? site.email;
    const from = process.env.CONTACT_FROM ?? `BAFC Website <onboarding@resend.dev>`;
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: data.email || undefined,
      subject: `פנייה חדשה מהאתר: ${data.name}`,
      text: [`שם: ${data.name}`, `טלפון: ${data.phone}`, `אימייל: ${data.email || "-"}`, "", data.message || "(ללא הודעה)"].join("\n"),
      html: `<div dir="rtl" style="font-family:sans-serif;line-height:1.7"><h2>פנייה חדשה מהאתר</h2><p><b>שם:</b> ${escape(data.name)}<br><b>טלפון:</b> <a href="tel:${escape(data.phone)}">${escape(data.phone)}</a><br><b>אימייל:</b> ${escape(data.email || "-")}</p><p style="white-space:pre-wrap">${escape(data.message || "(ללא הודעה)")}</p></div>`,
    });
    if (error) throw error;
    return { status: "success", message: home.form.success };
  } catch (err) {
    console.error("Contact form send failed:", err);
    return { status: "error", message: home.form.error };
  }
}
