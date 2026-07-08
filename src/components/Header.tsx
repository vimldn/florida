"use client";

import Link from "next/link";
import { useState } from "react";
import { site } from "@/config/site";
import { services } from "@/data/services";
import { locations } from "@/data/locations";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex items-center gap-2.5" aria-label={`${site.businessName} home`}>
          <img
            src="/logo-mark.png"
            alt=""
            width={40}
            height={40}
            className="h-10 w-10 shrink-0"
          />
          <span className="text-lg font-extrabold leading-tight text-slate-900 sm:text-xl">
            {site.businessName}
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          <Link href="/" className="text-sm font-medium text-slate-700 hover:text-brand">
            Home
          </Link>

          <div className="group relative">
            <Link
              href="/services/"
              className="flex items-center gap-1 text-sm font-medium text-slate-700 hover:text-brand"
            >
              Services
              <span aria-hidden>&#9662;</span>
            </Link>
            <div className="invisible absolute left-0 top-full z-50 w-72 rounded-md border border-slate-200 bg-white p-2 opacity-0 shadow-lg transition group-hover:visible group-hover:opacity-100">
              {services.map((s) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}/`}
                  className="block rounded px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-brand"
                >
                  {s.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="group relative">
            <Link
              href="/locations/"
              className="flex items-center gap-1 text-sm font-medium text-slate-700 hover:text-brand"
            >
              Locations
              <span aria-hidden>&#9662;</span>
            </Link>
            <div className="invisible absolute left-0 top-full z-50 w-64 rounded-md border border-slate-200 bg-white p-2 opacity-0 shadow-lg transition group-hover:visible group-hover:opacity-100">
              {locations.map((l) => (
                <Link
                  key={l.slug}
                  href={`/locations/${l.slug}/`}
                  className="block rounded px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-brand"
                >
                  {l.name}
                </Link>
              ))}
            </div>
          </div>

          <Link href="/about/" className="text-sm font-medium text-slate-700 hover:text-brand">
            About
          </Link>
          <Link href="/contact/" className="text-sm font-medium text-slate-700 hover:text-brand">
            Contact
          </Link>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a href={site.phoneHref} className="text-sm font-bold text-slate-900 hover:text-brand">
            {site.phone}
          </a>
          <a
            href={site.phoneHref}
            className="rounded-md bg-brand px-4 py-2 text-sm font-bold text-white hover:bg-brand-dark"
          >
            Call Now
          </a>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={site.phoneHref}
            className="rounded-md bg-brand px-3 py-2 text-sm font-bold text-white"
          >
            Call
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-label="Toggle menu"
            className="rounded-md border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700"
          >
            Menu
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="border-t border-slate-200 bg-white lg:hidden">
          <nav className="mx-auto max-w-6xl px-4 py-3" aria-label="Mobile">
            <Link href="/" onClick={() => setMenuOpen(false)} className="block py-2 font-medium text-slate-800">
              Home
            </Link>
            <p className="pt-3 text-xs font-bold uppercase tracking-wide text-slate-400">Services</p>
            {services.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}/`}
                onClick={() => setMenuOpen(false)}
                className="block py-2 pl-2 text-slate-700"
              >
                {s.name}
              </Link>
            ))}
            <p className="pt-3 text-xs font-bold uppercase tracking-wide text-slate-400">Locations</p>
            {locations.map((l) => (
              <Link
                key={l.slug}
                href={`/locations/${l.slug}/`}
                onClick={() => setMenuOpen(false)}
                className="block py-2 pl-2 text-slate-700"
              >
                {l.name}
              </Link>
            ))}
            <div className="mt-3 border-t border-slate-200 pt-3">
              <Link href="/about/" onClick={() => setMenuOpen(false)} className="block py-2 text-slate-700">
                About
              </Link>
              <Link href="/contact/" onClick={() => setMenuOpen(false)} className="block py-2 text-slate-700">
                Contact
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
