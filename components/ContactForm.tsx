"use client";
import { useState } from "react";
import { site } from "@/lib/site";

const field = "mt-1 w-full rounded-md border border-line bg-panel px-3 py-2.5 text-ink focus:border-accent";

export default function ContactForm() {
  const [status, setStatus] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const get = (k: string) => String(d.get(k) ?? "").trim();
    const body = `${get("message")}\n\n${get("name")} <${get("email")}>`;
    if (site.email) {
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(get("subject"))}&body=${encodeURIComponent(body)}`;
      setStatus("Your email app should open with the message ready to send.");
      return;
    }
    try {
      await navigator.clipboard.writeText(`Subject: ${get("subject")}\n\n${body}`);
      setStatus("Email is not set up yet. Your message was copied so you can send it another way.");
    } catch {
      setStatus("Email is not set up yet. Please reach me through GitHub.");
    }
  }
 
  return (
    <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
      <label className="text-sm text-muted">Name<input name="name" required autoComplete="name" className={field} /></label>
      <label className="text-sm text-muted">Email<input name="email" type="email" required autoComplete="email" className={field} /></label>
      <label className="text-sm text-muted sm:col-span-2">Subject<input name="subject" required className={field} /></label>
      <label className="text-sm text-muted sm:col-span-2">Message<textarea name="message" required rows={5} className={field} /></label>
      <div className="sm:col-span-2">
        <button type="submit" className="cursor-pointer rounded-md bg-ink px-5 py-2.5 text-sm font-medium text-bg hover:bg-white/80">
          {site.email ? "Send message" : "Copy message"}
        </button>
        <p role="status" className="mt-3 text-sm text-muted">{status}</p>
      </div>
    </form>
  );
}
