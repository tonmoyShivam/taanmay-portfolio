import Link from "next/link";

export default function NotFound() {
  return (
    <div className="section-pad flex min-h-[70vh] flex-col justify-center">
      <div className="mx-auto max-w-5xl">
        <p className="meta">404</p>
        <h1 className="section-title mt-4">Page not found</h1>
        <Link href="/" className="text-link mt-8 inline-flex no-underline">
          Back home →
        </Link>
      </div>
    </div>
  );
}
