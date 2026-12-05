"use client";
import { useState } from "react";

const links = ["services", "work", "contact"];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  function toggleTheme() {
    document.documentElement.classList.toggle("dark");
  }

  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between px-6 py-3">
        <a href="#" className="font-bold text-violet-600">💧Inkling Studio</a>
        <div className="flex gap-4 sm:order-last sm:ml-6">
          <button onClick={toggleTheme} aria-label="Toggle dark mode">🌓</button>
          <button onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open} className="sm:hidden">☰</button>
        </div>
        <div className={`${open ? "flex" : "hidden"} w-full flex-col gap-3 pt-3 capitalize sm:ml-auto sm:flex sm:w-auto sm:flex-row sm:gap-6 sm:pt-0`}>
          {links.map((link) => (
            <a key={link} href={`#${link}`} onClick={() => setOpen(false)}>{link}</a>
          ))}
        </div>
      </nav>
    </header>
  );
}