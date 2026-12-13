import { site } from "@/lib/site";
export default function Footer() {
  return (
    <footer className="border-t border-line">
      <p className="mx-auto max-w-5xl px-5 py-8 text-sm text-muted">Built by {site.name}.</p>
    </footer>
  );
}
