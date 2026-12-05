export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center text-center px-6 bg-linear-to-br from-violet-100 via-white to-orange-100">
      <h1 className="text-4xl md:text-6xl font-bold text-slate-900">
        Inkling Studio
      </h1>
      <p className="mt-4 text-lg text-slate-600">
        Small ideas, drawn big.
      </p>
      <a href="#work" className="mt-8 rounded-full bg-violet-600 px-8 py-3 text-white hover:bg-violet-700">
        View Our Work
      </a>
    </section>
  );
}