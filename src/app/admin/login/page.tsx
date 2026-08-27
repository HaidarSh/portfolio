import { LoginForm } from "@/components/admin/LoginForm";

export const metadata = { title: "Studio login" };

export default function LoginPage() {
  return (
    <main className="grid min-h-screen md:grid-cols-2">
      <section className="relative hidden overflow-hidden md:block">
        <div className="aurora" />
        <div className="relative flex h-full flex-col justify-between p-12">
          <p className="font-display text-3xl">Atelier</p>
          <h1 className="display-title text-7xl">Private<br />studio</h1>
          <p className="max-w-sm text-ivory-dim">
            Add projects, rewrite the biography, and keep the public site in lockstep — without touching code.
          </p>
        </div>
      </section>
      <section className="flex items-center justify-center px-6 py-16">
        <div className="w-full max-w-md">
          <p className="eyebrow mb-4">Restricted</p>
          <h2 className="font-display text-4xl">Sign in</h2>
          <p className="mt-3 mb-8 text-stone">Use the credentials in your `.env` file.</p>
          <LoginForm />
        </div>
      </section>
    </main>
  );
}
