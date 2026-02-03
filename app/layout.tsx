import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Sovereign QI by Vector for Good",
  description:
    "Sovereign QI is a sovereign AI safety council that stress-tests high-risk decisions against queer safety, ESG, and EU AI Act Article 14 before people pay the price.",
  openGraph: {
    title: "Sovereign QI – Test your policies before your people pay",
    description:
      "See the Sovereign QI multi-agent council simulate high-risk policies, detect privacy leaks, and apply human oversight under EU AI Act Article 14.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="bg-slate-950 text-slate-100 font-sans antialiased">
        {/* Header */}
        <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
          <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition">
              <div className="h-7 w-7 rounded-md bg-gradient-to-tr from-blue-500 to-purple-500" />
              <span className="text-sm font-bold tracking-tight hidden sm:inline">
                Sovereign QI
              </span>
            </Link>

            {/* Nav Links */}
            <div className="hidden md:flex items-center gap-6 text-sm">
              <Link
                href="/product/sovereign-qi"
                className="text-slate-300 hover:text-white transition"
              >
                Product
              </Link>
              <Link href="/pricing" className="text-slate-300 hover:text-white transition">
                Pricing
              </Link>
              <Link href="/investors" className="text-slate-300 hover:text-white transition">
                Investors
              </Link>
              <Link href="/about" className="text-slate-300 hover:text-white transition">
                About
              </Link>
              <div className="w-px h-5 bg-slate-700" />
              <Button asChild size="sm">
                <Link href="/demo">Run Demo</Link>
              </Button>
            </div>

            {/* Mobile Menu Button (simple link for now) */}
            <div className="md:hidden">
              <Button asChild size="sm">
                <Link href="/demo">Demo</Link>
              </Button>
            </div>
          </nav>
        </header>

        {/* Main content */}
        <main className="min-h-[calc(100vh-180px)]">{children}</main>

        {/* Footer */}
        <footer className="border-t border-slate-800 bg-slate-950/50 mt-10">
          <div className="max-w-6xl mx-auto px-6 py-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
              {/* Brand */}
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <div className="h-6 w-6 rounded-md bg-gradient-to-tr from-blue-500 to-purple-500" />
                  <span className="text-sm font-bold">Sovereign QI</span>
                </div>
                <p className="text-xs text-slate-500">
                  AI safety council by Vector for Good
                </p>
              </div>

              {/* Product */}
              <div>
                <h3 className="text-xs font-semibold text-slate-300 mb-3 uppercase tracking-wide">
                  Product
                </h3>
                <ul className="space-y-2 text-xs text-slate-400">
                  <li>
                    <Link
                      href="/product/sovereign-qi"
                      className="hover:text-slate-200 transition"
                    >
                      How it works
                    </Link>
                  </li>
                  <li>
                    <Link href="/demo" className="hover:text-slate-200 transition">
                      Live demo
                    </Link>
                  </li>
                  <li>
                    <Link href="/pricing" className="hover:text-slate-200 transition">
                      Pricing
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Company */}
              <div>
                <h3 className="text-xs font-semibold text-slate-300 mb-3 uppercase tracking-wide">
                  Company
                </h3>
                <ul className="space-y-2 text-xs text-slate-400">
                  <li>
                    <Link href="/about" className="hover:text-slate-200 transition">
                      About us
                    </Link>
                  </li>
                  <li>
                    <Link href="/investors" className="hover:text-slate-200 transition">
                      For investors
                    </Link>
                  </li>
                  <li>
                    <a
                      href="mailto:hello@vectorforgood.com"
                      className="hover:text-slate-200 transition"
                    >
                      Contact
                    </a>
                  </li>
                </ul>
              </div>

              {/* Legal */}
              <div>
                <h3 className="text-xs font-semibold text-slate-300 mb-3 uppercase tracking-wide">
                  Legal
                </h3>
                <ul className="space-y-2 text-xs text-slate-400">
                  <li>
                    <Link
                      href="/legal/terms"
                      className="hover:text-slate-200 transition"
                    >
                      Terms of Service
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/legal/privacy"
                      className="hover:text-slate-200 transition"
                    >
                      Privacy Policy
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/legal/ai-oversight"
                      className="hover:text-slate-200 transition"
                    >
                      AI Oversight
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            {/* Bottom bar */}
            <div className="border-t border-slate-800 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
              <div>
                © {new Date().getFullYear()} Vector for Good OÜ. Built in Estonia.
              </div>
              <div className="flex items-center gap-4">
                <a
                  href="https://github.com/vectorforgood"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-slate-300 transition"
                >
                  GitHub
                </a>
                <a
                  href="mailto:hello@vectorforgood.com"
                  className="hover:text-slate-300 transition"
                >
                  Email
                </a>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
