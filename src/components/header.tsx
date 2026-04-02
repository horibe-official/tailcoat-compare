"use client";

import Link from "next/link";
import { useState } from "react";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-card/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-6 lg:px-8">
        <Link href="/" className="font-serif text-xl font-bold text-primary">
          燕尾服比較
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 md:flex">
          <Link
            href="/compare"
            className="text-sm font-medium text-secondary transition-colors duration-200 hover:text-primary"
          >
            比較する
          </Link>
          <Link
            href="/tailors"
            className="text-sm font-medium text-secondary transition-colors duration-200 hover:text-primary"
          >
            テーラー一覧
          </Link>
          <Link
            href="/guide/how-to-choose"
            className="text-sm font-medium text-secondary transition-colors duration-200 hover:text-primary"
          >
            ガイド
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-md md:hidden"
          aria-label="メニューを開く"
          aria-expanded={menuOpen}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {menuOpen ? (
              <>
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </>
            ) : (
              <>
                <line x1="4" y1="8" x2="20" y2="8" />
                <line x1="4" y1="16" x2="20" y2="16" />
              </>
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Nav */}
      {menuOpen && (
        <nav className="border-t border-border px-4 pb-4 pt-2 md:hidden">
          <Link
            href="/compare"
            onClick={() => setMenuOpen(false)}
            className="block py-3 text-sm font-medium text-secondary"
          >
            比較する
          </Link>
          <Link
            href="/tailors"
            onClick={() => setMenuOpen(false)}
            className="block py-3 text-sm font-medium text-secondary"
          >
            テーラー一覧
          </Link>
          <Link
            href="/guide/how-to-choose"
            onClick={() => setMenuOpen(false)}
            className="block py-3 text-sm font-medium text-secondary"
          >
            ガイド
          </Link>
        </nav>
      )}
    </header>
  );
}
