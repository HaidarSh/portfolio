import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="eyebrow mb-6">404</p>
      <h1 className="display-title text-6xl md:text-8xl">Lost in the atelier</h1>
      <Link href="/" className="mt-10 rounded-full border border-line px-6 py-3 text-sm uppercase tracking-[0.16em]">
        Return home
      </Link>
    </main>
  );
}
