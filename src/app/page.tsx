export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-5xl items-center px-6 py-20">
      <section aria-labelledby="welcome-heading" className="max-w-2xl">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-blue-700">
          Pupafixa Technologies · Digital Product Solutions
        </p>
        <h1 id="welcome-heading" className="text-4xl font-semibold tracking-tight sm:text-6xl">
          Building outcomes, not just tools.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-8 text-slate-700">
          Software engineering, digital products, AI and automation for practical business problems.
        </p>
        <p className="mt-10 border-l-2 border-amber-300 pl-4 text-sm text-slate-600">
          Foundation preview. The official logo and approved company materials are required before the brand experience is finalized.
        </p>
      </section>
    </main>
  );
}
