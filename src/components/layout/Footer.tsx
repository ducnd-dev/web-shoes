import Link from "next/link";
import { Facebook, Instagram, Twitter } from "lucide-react";

const shopLinks = [
  { href: "/products", label: "All Products" },
  { href: "/products?category=sneakers", label: "Sneakers" },
  { href: "/products?category=running", label: "Running" },
];

const helpLinks = [
  { href: "#", label: "Shipping" },
  { href: "#", label: "Returns" },
  { href: "#", label: "Size Guide" },
];

const companyLinks = [
  { href: "#", label: "About" },
  { href: "#", label: "Contact" },
  { href: "#", label: "Careers" },
];

const social = [
  { href: "#", icon: Instagram },
  { href: "#", icon: Facebook },
  { href: "#", icon: Twitter },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-neutral-950 text-neutral-300">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link href="/" className="text-xl font-semibold text-white">
              Sole
            </Link>
            <p className="mt-3 max-w-xs text-sm">
              Premium sneakers and lifestyle footwear. Quality and style for every step.
            </p>
            <div className="mt-4 flex gap-4">
              {social.map(({ href, icon: Icon }) => (
                <a
                  key={href}
                  href={href}
                  className="text-neutral-400 transition-colors hover:text-white"
                  aria-label={Icon.name}
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Shop
            </h3>
            <ul className="mt-4 space-y-2">
              {shopLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Help
            </h3>
            <ul className="mt-4 space-y-2">
              {helpLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Company
            </h3>
            <ul className="mt-4 space-y-2">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-neutral-800 pt-8 text-center text-sm text-neutral-500">
          © {new Date().getFullYear()} Sole. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
