import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

export const metadata: Metadata = {
  title: "Pricing – Sovereign QI by Vector for Good",
  description:
    "Flexible enterprise pricing for Sovereign QI. Start with pilots, then scale the council and SISI coverage across travel, HR, and vendor decisions.",
};

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      {/* Hero */}
      <section className="px-6 pt-24 pb-12 text-center">
        <div className="max-w-4xl mx-auto">
          <Badge variant="outline" className="mb-3 font-mono tracking-[0.25em] uppercase">
            Pricing · Sovereign QI
          </Badge>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Enterprise‑grade safety,
            <br />
            modular by design.
          </h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            We price Sovereign QI on coverage and complexity—not seats. Start with a focused pilot, then extend the
            council and SISI coverage across travel, HR, and vendor policies.
          </p>
        </div>
      </section>

      {/* Modules / tiers */}
      <section className="px-6 pb-20">
        <div className="max-w-6xl mx-auto grid gap-8 md:grid-cols-3">
          {/* Design Partner */}
          <Card className="bg-slate-900/70 border-slate-800 flex flex-col">
            <CardHeader>
              <div className="flex items-center justify-between mb-1">
                <CardTitle className="text-sm uppercase tracking-wide text-emerald-400">
                  Design Partner
                </CardTitle>
                <Badge variant="outline" className="text-[10px]">
                  Early Access
                </Badge>
              </div>
              <CardDescription className="text-xs text-slate-500">
                For early adopters and lighthouse use‑cases.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4 flex-1">
              <div>
                <div className="text-3xl font-bold text-white">Custom</div>
                <div className="text-xs text-slate-400">3–6 month engagement</div>
              </div>
              <ul className="text-xs text-slate-300 space-y-2">
                <li>• 1–2 priority journeys (e.g., EMEA travel, one HR policy)</li>
                <li>• Up to 8 council agents configured</li>
                <li>• SISI scoring for selected regions/populations</li>
                <li>• Co‑designed oversight playbooks and Turing Patches</li>
              </ul>
              <div className="mt-auto pt-4">
                <Button
                  asChild
                  className="w-full"
                >
                  <a href="mailto:hello@vectorforgood.com?subject=Sovereign%20QI%20Design%20Partner">
                    Discuss Design Partner Terms
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Council Pilot (highlighted) */}
          <Card className="relative bg-slate-900 border border-blue-500/60 shadow-[0_0_40px_rgba(37,99,235,0.25)] flex flex-col overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-transparent to-purple-600/10 pointer-events-none" />
            <CardHeader className="relative z-10">
              <div className="flex items-center justify-between mb-1">
                <CardTitle className="text-sm uppercase tracking-wide text-blue-400">
                  Council Pilot
                </CardTitle>
                <Badge className="bg-blue-500 text-[10px]">Most Popular</Badge>
              </div>
              <CardDescription className="text-xs text-slate-300">
                Standard entry point for global enterprises.
              </CardDescription>
            </CardHeader>
            <CardContent className="relative z-10 flex flex-col gap-4 flex-1">
              <div>
                <div className="text-3xl font-bold text-white">Custom</div>
                <div className="text-xs text-slate-400">Annual contract · PoC + rollout</div>
              </div>
              <ul className="text-xs text-slate-200 space-y-2">
                <li>• Full 12‑agent council for 1–3 critical domains</li>
                <li>• SISI integration for multiple regions / traveler profiles</li>
                <li>• Human chair workflows, approvals, and audit logging</li>
                <li>• Integration support (HRIS, T&E, vendor systems)</li>
              </ul>
              <div className="mt-auto pt-4">
                <Button
                  asChild
                  className="w-full"
                >
                  <a href="mailto:hello@vectorforgood.com?subject=Sovereign%20QI%20Council%20Pilot">
                    Book Pricing & Architecture Session
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Enterprise Rollout */}
          <Card className="bg-slate-900/70 border-slate-800 flex flex-col">
            <CardHeader>
              <div className="flex items-center justify-between mb-1">
                <CardTitle className="text-sm uppercase tracking-wide text-slate-200">
                  Enterprise Rollout
                </CardTitle>
                <Badge variant="outline" className="text-[10px]">
                  Multi‑year
                </Badge>
              </div>
              <CardDescription className="text-xs text-slate-500">
                For multi‑region, multi‑business‑unit deployments.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4 flex-1">
              <div>
                <div className="text-3xl font-bold text-white">Custom</div>
                <div className="text-xs text-slate-400">Multi‑year programs</div>
              </div>
              <ul className="text-xs text-slate-300 space-y-2">
                <li>• Dedicated councils per region or line of business</li>
                <li>• Expanded SISI coverage and custom indices</li>
                <li>• Joint governance, risk and compliance reporting</li>
                <li>• Optional advisory: queer safety, ESG, AI governance</li>
              </ul>
              <div className="mt-auto pt-4">
                <Button
                  asChild
                  variant="outline"
                  className="w-full"
                >
                  <a href="mailto:hello@vectorforgood.com?subject=Sovereign%20QI%20Enterprise%20Rollout">
                    Talk to Us About Enterprise
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* FAQ / reassurance */}
      <section className="px-6 pb-24">
        <div className="max-w-5xl mx-auto border-t border-slate-800 pt-10">
          <h2 className="text-xl sm:text-2xl font-semibold mb-4 text-white">Pricing FAQ</h2>
          <Accordion type="single" collapsible className="w-full text-sm text-slate-300">
            <AccordionItem value="faq-1">
              <AccordionTrigger>Do you offer per‑seat pricing?</AccordionTrigger>
              <AccordionContent>
                No. Sovereign QI is priced on coverage (domains, regions, and data integrations), not individual users.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="faq-2">
              <AccordionTrigger>How long does it take to see value?</AccordionTrigger>
              <AccordionContent>
                Most design partners see clear gaps and remediation opportunities on 1–2 journeys in 60–90 days,
                including at least one “Turing Patch” where we fix a policy that was quietly harming people.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="faq-3">
              <AccordionTrigger>
                Can you support AI Act and internal governance reviews?
              </AccordionTrigger>
              <AccordionContent>
                Yes. Sovereign QI is designed around human oversight obligations in the EU AI Act, and generates audit
                artifacts you can use with regulators and internal risk committees.
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="sm">
              <Link href="/demo">See the Demo</Link>
            </Button>
            <Button asChild variant="outline" size="sm">
              <a href="mailto:hello@vectorforgood.com?subject=Sovereign%20QI%20Pricing">
                Contact Sales
              </a>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
