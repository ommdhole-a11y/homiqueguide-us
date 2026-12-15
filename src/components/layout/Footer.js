import Link from "next/link";
import RegionLinks from "./RegionLinks";
import { CookieSettingsButton } from "@/components/consent/CookieConsent";
import { Mail, Phone, MapPin } from "lucide-react";
import { footerNav } from "@/data/navigation";
import { siteConfig } from "@/data/site";
import { blogCategories } from "@/data/blog";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="container-main py-12 lg:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2" aria-label="Homique USA home">
              <img src="/logo.svg" alt="Homique" width="172" height="56" className="h-12 w-auto" loading="lazy" />
              <span className="rounded-md bg-primary-light px-1.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-primary">USA</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              {siteConfig.description}
            </p>
            <div className="mt-6 space-y-2">
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-2 text-sm text-body hover:text-primary"
              >
                <Mail className="h-4 w-4" />
                {siteConfig.email}
              </a>
              <a
                href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
                className="flex items-center gap-2 text-sm text-body hover:text-primary"
              >
                <Phone className="h-4 w-4" />
                {siteConfig.phone}
              </a>
              <p className="flex items-start gap-2 text-sm text-body">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                {siteConfig.address}
              </p>
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-heading">
              Advisor
            </h3>
            <ul className="space-y-2.5">
              {footerNav.advisor.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-heading">
              Resources
            </h3>
            <ul className="space-y-2.5">
              {footerNav.resources.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-heading">
              Blog Topics
            </h3>
            <ul className="space-y-2.5">
              {blogCategories.slice(0, 6).map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/blog/${cat.slug}`}
                    className="text-sm text-muted transition-colors hover:text-primary"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <RegionLinks />

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-8 sm:flex-row">
          <p className="text-sm text-muted">
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex gap-6">
            {footerNav.company.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-muted transition-colors hover:text-primary"
              >
                {link.label}
              </Link>
            ))}
            <CookieSettingsButton className="text-sm text-muted transition-colors hover:text-primary" />
          </div>
        </div>
      </div>
    </footer>
  );
}
