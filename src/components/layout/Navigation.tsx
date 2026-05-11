"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cartCount, useCart } from "@/store/cart";
import { cn } from "@/lib/cn";
import { Logo } from "@/components/ui/Logo";
import {
  IconBag,
  IconClose,
  IconHeart,
  IconMenu,
  IconSearch,
  IconUser,
} from "@/components/ui/Icon";

const navLinks = [
  { label: "Collection", href: "/collections/signature" },
  { label: "Atelier", href: "/about" },
  { label: "Journal", href: "/about#journal" },
  { label: "AI Concierge", href: "/ai" },
  { label: "Contact", href: "/contact" },
];

export function Navigation() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const openCart = useCart((s) => s.openCart);
  const count = useCart((s) => cartCount(s.lines));
  const wishlistCount = useCart((s) => s.wishlist.length);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[backdrop-filter,background,border-color] duration-500",
          scrolled
            ? "border-b border-white/5 bg-obsidian/60 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <div className="mx-auto flex h-[--nav-height] max-w-[1440px] items-center justify-between px-6 md:px-10">
          <Link href="/" className="group relative">
            <Logo />
          </Link>

          <nav className="hidden items-center gap-9 md:flex">
            {navLinks.map((l) => {
              const active =
                pathname === l.href ||
                (l.href.startsWith("/collections") &&
                  pathname.startsWith("/collections"));
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className={cn(
                    "group relative font-mono text-[11px] uppercase tracking-widest2 transition-colors",
                    active
                      ? "text-platinum"
                      : "text-fog hover:text-platinum",
                  )}
                >
                  <span>{l.label}</span>
                  <span
                    className={cn(
                      "absolute -bottom-2 left-0 h-px w-full origin-left bg-gradient-to-r from-aurum via-aurumHi to-aurum transition-transform duration-500 ease-out",
                      active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                    )}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <IconButton label="Search">
              <IconSearch />
            </IconButton>
            <IconButton label="Account" className="hidden sm:inline-flex">
              <IconUser />
            </IconButton>
            <IconButton label="Wishlist" badge={wishlistCount} href="/cart">
              <IconHeart />
            </IconButton>
            <IconButton label="Bag" badge={count} onClick={openCart}>
              <IconBag />
            </IconButton>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="ml-1 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-platinum transition hover:bg-white/5 md:hidden"
            >
              <IconMenu />
            </button>
          </div>
        </div>

        <div className="pointer-events-none h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <MobileMenu onClose={() => setMobileOpen(false)} />
        )}
      </AnimatePresence>
    </>
  );
}

function IconButton({
  children,
  label,
  onClick,
  href,
  badge,
  className,
}: {
  children: React.ReactNode;
  label: string;
  onClick?: () => void;
  href?: string;
  badge?: number;
  className?: string;
}) {
  const inner = (
    <span className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-platinum transition hover:bg-white/5">
      {children}
      {badge && badge > 0 ? (
        <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-metallic-gold px-1 font-mono text-[9px] font-medium text-obsidian">
          {badge}
        </span>
      ) : null}
    </span>
  );
  if (href) {
    return (
      <Link href={href} aria-label={label} className={cn(className)}>
        {inner}
      </Link>
    );
  }
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={cn(className)}
    >
      {inner}
    </button>
  );
}

function MobileMenu({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      className="fixed inset-0 z-[60] md:hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="absolute inset-0 bg-obsidian/90 backdrop-blur-xl" />
      <motion.div
        initial={{ y: "-3%", opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: "-3%", opacity: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative flex h-full flex-col"
      >
        <div className="flex items-center justify-between px-6 pt-5">
          <Logo />
          <button
            aria-label="Close menu"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-platinum"
          >
            <IconClose />
          </button>
        </div>
        <nav className="flex flex-1 flex-col justify-center gap-4 px-8">
          {navLinks.map((l, i) => (
            <motion.div
              key={l.href}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.08 * i + 0.1, duration: 0.7 }}
            >
              <Link
                href={l.href}
                onClick={onClose}
                className="block font-display text-5xl font-light tracking-tight"
              >
                <span className="metallic-text">{l.label}</span>
              </Link>
            </motion.div>
          ))}
        </nav>
        <div className="border-t border-white/10 px-8 py-6 font-mono text-[11px] uppercase tracking-widest2 text-fog">
          <div>Atelier · Zurich</div>
          <div>hello@luminite.studio</div>
        </div>
      </motion.div>
    </motion.div>
  );
}
