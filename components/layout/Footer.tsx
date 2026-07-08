import Link from "next/link";
import { TQLFamilyLogo } from "@/components/logo/TQLFamilyLogo";
import { footerNavigation } from "@/data/navigation";
import { contact } from "@/data/contact";
import { brand } from "@/data/brand";

export function Footer() {
  return (
    <footer className="bg-navy text-white" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="lg:col-span-1">
            <TQLFamilyLogo theme="light" showTagline />
            <p className="mt-4 text-sm text-white/70 leading-relaxed">
              {brand.tagline}
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-tql-gold mb-4">Company</h3>
            <ul className="space-y-2">
              {footerNavigation.company.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-white/70 hover:text-tql-gold transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-tql-gold mb-4">TQL Companies</h3>
            <ul className="space-y-2">
              {footerNavigation.tqlCompanies.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-white/70 hover:text-tql-gold transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-tql-gold mb-4">Contact</h3>
            <address className="not-italic text-sm text-white/70 space-y-2">
              <p>{contact.office.name}</p>
              <p>{contact.office.street}</p>
              <p>{contact.office.city}, {contact.office.state} {contact.office.zip}</p>
              <p>
                <a href={`mailto:${contact.email}`} className="hover:text-tql-gold transition-colors">
                  {contact.email}
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10">
          <p className="text-xs text-white/50 leading-relaxed max-w-4xl">
            {brand.disclaimer}
          </p>
          <div className="mt-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <p className="text-sm text-white/50">
              &copy; {new Date().getFullYear()} {brand.legalName}. All rights reserved.
            </p>
            <div className="flex gap-4 text-sm text-white/50">
              <Link href="/contact" className="hover:text-tql-gold transition-colors">Contact</Link>
              <Link href="/resources" className="hover:text-tql-gold transition-colors">Resources</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}