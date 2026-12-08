"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { config } from "@/lib/config";
import { cn } from "@/lib/utils";

type Name = "name" | "reach" | "message";
const validators: Record<Name, (v: string) => string> = {
  name: (v) => (v.length >= 2 ? "" : "Enter your name."),
  reach: (v) => (v.length >= 5 ? "" : "Enter a phone number or email so we can reply."),
  message: (v) => (v.length >= 10 ? "" : "Write a short message (at least 10 characters)."),
};

/** Sends to a form service (e.g. Formspree) if NEXT_PUBLIC_CONTACT_FORM_ENDPOINT is set; otherwise opens WhatsApp with the message. */
export function ContactForm() {
  const [errors, setErrors] = useState<Partial<Record<Name, string>>>({});
  const [status, setStatus] = useState<{ text: string; tone: "info" | "ok" | "error" }>({ text: "", tone: "info" });
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const d = new FormData(form);
    const v = (n: string) => String(d.get(n) ?? "").trim();
    if (v("_gotcha")) return; // honeypot

    const next: Partial<Record<Name, string>> = {};
    (Object.keys(validators) as Name[]).forEach((n) => {
      const m = validators[n](v(n));
      if (m) next[n] = m;
    });
    setErrors(next);
    const bad = (Object.keys(next) as Name[])[0];
    if (bad) {
      (form.elements.namedItem(bad) as HTMLElement).focus();
      return;
    }

    setBusy(true);
    setStatus({ text: "Sending…", tone: "info" });
    try {
      if (config.contactEndpoint) {
        const r = await fetch(config.contactEndpoint, { method: "POST", headers: { Accept: "application/json" }, body: d });
        if (!r.ok) throw new Error("failed");
        form.reset();
        setStatus({ text: "Thanks. We have your message and will reply soon.", tone: "ok" });
      } else if (config.whatsapp) {
        const text = `Hello, this is ${v("name")} (${v("reach")}).\n\n${v("message")}`;
        window.open(`https://wa.me/${config.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
        setStatus({ text: "WhatsApp opened with your message. Press send there to reach us.", tone: "ok" });
      } else {
        throw new Error("unconfigured");
      }
    } catch {
      setStatus({ text: "We could not send your message. Please try again or contact us another way.", tone: "error" });
    } finally {
      setBusy(false);
    }
  }

  const field = "mt-1 rounded-xl bg-white px-4 text-base";
  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4 self-start rounded-2xl border border-black/10 p-6">
      <h2 className="text-xl font-semibold text-forest-deep">Send a message</h2>
      {(
        [
          ["name", "Your name", "name"],
          ["reach", "Phone number or email", "off"],
        ] as const
      ).map(([n, label, auto]) => (
        <div key={n}>
          <Label htmlFor={`c-${n}`} className="text-sm font-medium">
            {label}
          </Label>
          <Input id={`c-${n}`} name={n} autoComplete={auto} aria-invalid={Boolean(errors[n])} aria-describedby={`c-${n}-err`} className={cn(field, "h-12")} />
          <p id={`c-${n}-err`} hidden={!errors[n]} className="mt-1 text-sm text-red-700">
            {errors[n]}
          </p>
        </div>
      ))}
      <div>
        <Label htmlFor="c-message" className="text-sm font-medium">
          Message
        </Label>
        <Textarea id="c-message" name="message" rows={5} aria-invalid={Boolean(errors.message)} aria-describedby="c-message-err" className={cn(field, "py-3")} />
        <p id="c-message-err" hidden={!errors.message} className="mt-1 text-sm text-red-700">
          {errors.message}
        </p>
      </div>
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label>
          Leave empty
          <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <p role="status" className={cn("min-h-5 text-sm", status.tone === "ok" && "text-forest", status.tone === "error" && "text-red-700", status.tone === "info" && "text-mute")}>
        {status.text}
      </p>
      <Button type="submit" disabled={busy} className="h-12 w-full rounded-full text-base">
        Send message
      </Button>
    </form>
  );
}
