"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown } from "lucide-react";
import { TQLFamilyLogo } from "@/components/logo/TQLFamilyLogo";
import { ThemeToggle } from "./ThemeToggle";
import { Button } from "@/components/ui/Button";
import { mainNavigation } from "@/data/navigation";
import { cn } from "@/lib/utils";

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [companiesOpen, setCompaniesOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setCompaniesOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-background/90 backdrop-blur-md shadow-sm border-b border-card-border"
          : "bg-transparent"
      )}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <TQLFamilyLogo />

          <div className="hidden lg:flex items-center gap-1">
            {mainNavigation.map((item) =>
              item.children ? (
                <div key={item.href} className="relative group">
                  <button
                    type="button"
                    className={cn(
                      "flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-lg transition-colors",
                      pathname.startsWith("/business") || pathname.startsWith("/software") || pathname.startsWith("/acquisition") || pathname.startsWith("/equipment") || pathname === "/companies"
                        ? "text-tql-gold"
                        : "text-foreground hover:text-tql-gold"
                    )}
                    aria-haspopup="true"
                  >
                    {item.label}
                    <ChevronDown className="w-4 h-4" />
                  </button>
                  <div className="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                    <div className="bg-card border border-card-border rounded-xl shadow-lg py-2 min-w-[240px]">
                      <Link href={item.href} className="block px-4 py-2 text-sm font-medium text-foreground hover:text-tql-gold hover:bg-navy/5">
                        View All Companies
                      </Link>
                      <hr className="my-1 border-card-border" />
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="flex items-center gap-2 px-4 py-2 text-sm text-muted hover:text-foreground hover:bg-navy/5"
                        >
                          <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: child.accent }} />
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "px-3 py-2 text-sm font-medium rounded-lg transition-colors",
                    pathname === item.href ? "text-tql-gold" : "text-foreground hover:text-tql-gold"
                  )}
                >
                  {item.label}
                </Link>
              )
            )}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <ThemeToggle />
            <Button href="/contact" variant="gold" size="sm">
              Connect With TQL
            </Button>
          </div>

          <div className="flex lg:hidden items-center gap-2">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-foreground hover:bg-navy/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-tql-gold"
              aria-expanded={isOpen}
              aria-label={isOpen ? "Close menu" : "Open menu"}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-background border-b border-card-border overflow-hidden"
          >
            <div className="px-4 py-4 space-y-1">
              {mainNavigation.map((item) =>
                item.children ? (
                  <div key={item.href}>
                    <button
                      type="button"
                      onClick={() => setCompaniesOpen(!companiesOpen)}
                      className="flex items-center justify-between w-full px-3 py-3 text-base font-medium text-foreground"
                      aria-expanded={companiesOpen}
                    >
                      {item.label}
                      <ChevronDown className={cn("w-5 h-5 transition-transform", companiesOpen && "rotate-180")} />
                    </button>
                    <AnimatePresence>
                      {companiesOpen && (
                        <motion.div
                          initial={{ height: 0 }}
                          animate={{ height: "auto" }}
                          exit={{ height: 0 }}
                          className="pl-4 space-y-1 overflow-hidden"
                        >
                          <Link href={item.href} className="block px-3 py-2 text-sm text-tql-gold font-medium">
                            View All Companies
                          </Link>
                          {item.children.map((child) => (
                            <Link key={child.href} href={child.href} className="block px-3 py-2 text-sm text-muted">
                              {child.label}
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "block px-3 py-3 text-base font-medium rounded-lg",
                      pathname === item.href ? "text-tql-gold bg-tql-gold/10" : "text-foreground"
                    )}
                  >
                    {item.label}
                  </Link>
                )
              )}
              <div className="pt-4">
                <Button href="/contact" variant="gold" className="w-full">
                  Connect With TQL
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}