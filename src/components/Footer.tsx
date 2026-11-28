"use client";

import { usePathname } from "next/navigation";

const sans = "var(--font-inter), sans-serif";

export default function Footer() {
  const pathname = usePathname();
  const currentYear = new Date().getFullYear();

  if (pathname?.startsWith("/admin")) return null;

  return (
    <footer className="bg-[#0a0a0a]">
      {/* Top gold line */}
      <div className="h-px bg-gradient-to-r from-transparent via-[#C9A96E]/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-10">

          {/* Brand */}
          <div className="flex items-center gap-3">
            <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-9 h-9 flex-shrink-0">
              <circle cx="20" cy="20" r="18" stroke="#C9A96E" strokeWidth="0.75" fill="none" />
              <circle cx="20" cy="20" r="12" stroke="#C9A96E" strokeWidth="0.75" fill="none" opacity="0.5" />
              <text
                x="20" y="24"
                textAnchor="middle"
                fill="#C9A96E"
                fontSize="8.5"
                fontFamily="var(--font-inter), sans-serif"
                fontWeight="500"
                letterSpacing="0.5"
              >
                TGC
              </text>
            </svg>
            <div>
              <p className="text-white text-sm tracking-[0.18em] uppercase" style={{ fontFamily: sans }}>
                The Golden Circle
              </p>
              <p className="text-[#C9A96E]/50 text-[9px] tracking-[0.28em] uppercase mt-0.5" style={{ fontFamily: sans }}>
                Trading · Betting Models
              </p>
            </div>
          </div>

          {/* Nav links */}
          <nav className="flex flex-wrap gap-8">
            {[["Home", "/"], ["El Dorado", "/el-dorado"], ["Modules", "/el-dorado#modules"], ["The Chapel", "/chapel"]].map(([label, href]) => (
              <a
                key={label}
                href={href}
                className="text-[#555] text-[10px] tracking-[0.24em] uppercase hover:text-[#C9A96E] transition-colors"
                style={{ fontFamily: sans }}
              >
                {label}
              </a>
            ))}
          </nav>

          {/* Social + CTA */}
          <div className="flex items-center gap-5 flex-shrink-0">
            {/* Instagram */}
            <a
              href="https://www.instagram.com/thegoldencircleig/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-[#444] hover:text-[#C9A96E] transition-colors duration-300"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>
            {/* Discord */}
            <a
              href="https://discord.gg/dX7Ghutmeu"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Discord"
              className="text-[#444] hover:text-[#C9A96E] transition-colors duration-300"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
              </svg>
            </a>
            <div className="w-px h-4 bg-[#222]" />
            <a
              href="https://whop.com/joined/thegoldencircle/"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-[#C9A96E]/40 text-[#C9A96E] text-[10px] tracking-[0.22em] uppercase px-7 py-3 hover:bg-[#C9A96E] hover:text-[#0a0a0a] transition-all duration-300"
              style={{ fontFamily: sans }}
            >
              Get Access →
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-8 border-t border-[#1A1A1A] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[#333] text-xs" style={{ fontFamily: sans }}>
            &copy; {currentYear} The Golden Circle. All rights reserved.
          </p>
          <p className="text-[#333] text-xs text-center" style={{ fontFamily: sans }}>
            Educational content only. Trading involves significant risk of loss. Not financial advice.
          </p>
        </div>
      </div>
    </footer>
  );
}
