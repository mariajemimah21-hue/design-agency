import { Playfair_Display } from "next/font/google";

const playfair = Playfair_Display({ subsets: ["latin"], style: ["normal", "italic"] });

export default function Hero() {
  return (
    <section className="min-h-[75vh] flex flex-col items-center justify-center text-center px-6 bg-linear-to-br from-violet-100 via-white to-orange-100 dark:from-violet-950 dark:via-slate-950 dark:to-slate-900">
      <h1 className={`${playfair.className} text-5xl md:text-7xl font-semibold text-slate-900 dark:text-slate-100 fade-up`}>
  Inkling Studio
      </h1>
      <p className="mt-4 text-lg text-slate-600 dark:text-slate-300 fade-up">
        Small ideas, drawn big.
      </p>
      <a href="#work" className="mt-8 rounded-full bg-violet-600 px-8 py-3 text-white hover:bg-violet-700">
        View Our Work
      </a>
    </section>
  );
}