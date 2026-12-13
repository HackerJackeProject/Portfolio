import Link from "next/link";
export const metadata = { title: "Page not found" };
export default function NotFound() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-32">
      <p className="font-mono text-accent">404</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight">Page not found</h1>
      <p className="mt-3 text-muted">The page you are looking for does not exist or has moved.</p>
      <Link href="/" className="mt-8 inline-block rounded-md bg-ink px-5 py-2.5 text-sm font-medium text-bg">Back to home</Link>
    </div>
  );
}
