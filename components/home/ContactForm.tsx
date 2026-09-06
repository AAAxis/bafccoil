"use client";

import { useActionState, useEffect, useRef } from "react";
import { CircleCheck, Send, TriangleAlert } from "lucide-react";
import { sendContact, type ContactState } from "@/app/actions/contact";
import { home } from "@/content/home";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const initial: ContactState = { status: "idle" };

function Field({ name, label, error, type = "text", textarea, autoComplete }: { name: string; label: string; error?: string; type?: string; textarea?: boolean; autoComplete?: string }) {
  const id = `contact-${name}`;
  const cls = cn(
    "peer w-full rounded-lg border bg-mist px-4 py-3 text-ink placeholder-transparent transition focus:border-primary focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary/15",
    error ? "border-red-400" : "border-line",
  );
  return (
    <div className="relative">
      {textarea ? (
        <textarea id={id} name={name} rows={4} placeholder={label} className={cls} aria-invalid={!!error} aria-describedby={error ? `${id}-err` : undefined} />
      ) : (
        <input id={id} name={name} type={type} placeholder={label} className={cls} aria-invalid={!!error} aria-describedby={error ? `${id}-err` : undefined} autoComplete={autoComplete} dir={type === "tel" || type === "email" ? "ltr" : undefined} />
      )}
      <label
        htmlFor={id}
        className="pointer-events-none absolute -top-2.5 start-3 bg-white px-1.5 text-xs font-semibold text-primary transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:bg-transparent peer-placeholder-shown:text-sm peer-placeholder-shown:font-normal peer-placeholder-shown:text-muted peer-focus:-top-2.5 peer-focus:bg-white peer-focus:text-xs peer-focus:font-semibold peer-focus:text-primary"
      >
        {label}
      </label>
      {error && (
        <p id={`${id}-err`} className="mt-1 text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}

export function ContactForm() {
  const [state, action, pending] = useActionState(sendContact, initial);
  const form = useRef<HTMLFormElement>(null);
  const f = home.form;

  useEffect(() => {
    if (state.status === "success") form.current?.reset();
  }, [state.status]);

  return (
    <form ref={form} action={action} className="relative space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field name="name" label={f.name} error={state.errors?.name} autoComplete="name" />
        <Field name="phone" label={f.phone} type="tel" error={state.errors?.phone} autoComplete="tel" />
      </div>
      <Field name="email" label={f.email} type="email" error={state.errors?.email} autoComplete="email" />
      <Field name="message" label={f.message} textarea error={state.errors?.message} />
      <div className="pointer-events-none absolute inset-0 -z-10 h-0 w-0 overflow-hidden opacity-0" aria-hidden>
        <label htmlFor="contact-website">Website</label>
        <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" size="lg" disabled={pending}>
          <Send className="size-4 rtl:-scale-x-100" aria-hidden />
          {pending ? f.sending : f.submit}
        </Button>
        {state.status === "success" && (
          <p role="status" className="flex items-center gap-2 text-sm font-semibold text-green-700">
            <CircleCheck className="size-4" /> {state.message ?? f.success}
          </p>
        )}
        {state.status === "error" && state.message && (
          <p role="alert" className="flex items-center gap-2 text-sm font-semibold text-red-600">
            <TriangleAlert className="size-4" /> {state.message}
          </p>
        )}
      </div>
    </form>
  );
}
