"use client";

export default function Navbar() {
  function toggleTheme() {
    document.documentElement.classList.toggle("dark");
  }

  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
        <a href="#" className="font-bold text-violet-600">Inkling Studio</a>
        <div className="flex items-center gap-6">
          <a href="#services" className="hidden sm:block">Services</a>
          <a href="#work" className="hidden sm:block">Work</a>
          <a href="#contact" className="hidden sm:block">Contact</a>
          <button onClick={toggleTheme} aria-label="Toggle dark mode">🌓</button>
        </div>
      </nav>
    </header>
  );
}