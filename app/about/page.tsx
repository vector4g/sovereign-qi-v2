import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "About – Vector for Good & Sovereign QI",
  description:
    "Learn about Vector for Good, Sovereign QI, and the International Queer Safety Foundation – a coalition building sovereign AI safety councils for high-risk decisions.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      {/* Hero */}
      <section className="px-6 pt-24 pb-12">
        <div className="max-w-5xl mx-auto">
          <Badge
            variant="outline"
            className="mb-3 font-mono tracking-[0.25em] uppercase text-blue-300 bg-blue-900/30 border-blue-500/30"
          >
            About · Vector for Good & Sovereign QI
          </Badge>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Built to protect people,
            <br />
            not just comply with policy.
          </h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed">
            Vector for Good and the International Queer Safety Foundation are building sovereign AI safety councils so
            that high‑risk decisions are tested against real human impact—before people pay the price.
          </p>
        </div>
      </section>

      {/* Entities & mission */}
      <section className="px-6 pb-16">
        <div className="max-w-6xl mx-auto grid gap-10 md:grid-cols-2">
          <div className="space-y-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-semibold mb-2">Who we are</h2>
              <p className="text-slate-400 text-sm leading-relaxed mb-3">
                Vector for Good OÜ is a mission‑driven technology company headquartered in Estonia, focused on ESG,
                safety intelligence, and AI governance. Sovereign QI is our flagship product: a multi‑agent council that
                stress‑tests policies before they impact real people.
              </p>
              <p className="text-slate-400 text-sm leading-relaxed">
                We work in close partnership with the International Queer Safety Foundation (IQSF), a nonprofit focused
                on global queer safety, to ensure that marginalized communities are not an afterthought but the starting
                point for how we design and deploy AI.
              </p>
            </div>

            <div>
              <h2 className="text-xl sm:text-2xl font-semibold mb-2">What we believe</h2>
              <p className="text-slate-400 text-sm leading-relaxed mb-3">
                High‑risk AI systems should never be black boxes. They must be auditable, explainable, and subject to
                meaningful human oversight—especially when they affect travel, employment, safety, or access to care.
              </p>
              <p className="text-slate-400 text-sm leading-relaxed">
                Our work aligns with EU AI Act Article 14, which requires that humans can monitor AI systems, correctly
                interpret their output, and override or reverse automated decisions where necessary to protect health,
                safety, and fundamental rights.
              </p>
            </div>
          </div>

          {/* At-a-glance card */}
          <Card className="bg-slate-900/70 border-slate-800 h-fit">
            <CardHeader>
              <CardTitle className="text-sm font-semibold text-slate-100 mb-1">At a glance</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3 text-xs text-slate-300">
                <div className="flex justify-between">
                  <span className="text-slate-500">HQ</span>
                  <span className="font-mono">Tallinn, Estonia</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Focus</span>
                  <span className="font-mono">ESG, queer safety, AI governance</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Product</span>
                  <span className="font-mono">Sovereign QI safety council</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Nonprofit partner</span>
                  <span className="font-mono">IQSF (International Queer Safety Foundation)</span>
                </div>
              </div>
              <div className="border-t border-slate-800 pt-4 text-xs text-slate-400 space-y-1">
                <p>We work with:</p>
                <ul className="list-disc list-inside space-y-1">
                  <li>Global enterprises (HR, Risk, Security)</li>
                  <li>Travel and duty‑of‑care teams</li>
                  <li>NGOs and advocacy groups</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Governance & oversight */}
      <section className="px-6 pb-16 bg-slate-950">
        <div className="max-w-6xl mx-auto grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-xl sm:text-2xl font-semibold mb-2">Governance & oversight</h2>
            <p className="text-slate-400 text-sm leading-relaxed mb-3">
              Sovereign QI is built around the idea that AI for high‑risk contexts must be governable. Every automated
              decision is traceable back to council votes, SISI scores, and human interventions, with policy diffs
              recorded for audit.
            </p>
            <p className="text-slate-400 text-sm leading-relaxed mb-3">
              Our design aligns with human oversight principles in the EU AI Act: natural persons overseeing the system
              can understand how it works, monitor it during operation, and decide in any situation to disregard,
              override or reverse its output.
            </p>
            <p className="text-slate-400 text-sm leading-relaxed">
              We treat queer safety and intersectional risk as first‑class governance requirements—not edge cases—and
              design our councils and indices accordingly.
            </p>
          </div>

          {/* Simple timeline / story */}
          <Card className="bg-slate-900/70 border-slate-800">
            <CardHeader>
              <CardTitle className="text-sm font-semibold">How we got here</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <span className="font-mono text-[11px] text-slate-500 block mb-1">Step 1</span>
                <p className="text-xs text-slate-400">
                  Years of work in operations, safety, and ESG showed us that policies are often tested on the people
                  they should protect.
                </p>
              </div>
              <div>
                <span className="font-mono text-[11px] text-slate-500 block mb-1">Step 2</span>
                <p className="text-xs text-slate-400">
                  IQSF was founded to focus specifically on queer safety, and Vector for Good emerged to build the
                  technical layer—Sovereign QI—that enterprises can deploy.
                </p>
              </div>
              <div>
                <span className="font-mono text-[11px] text-slate-500 block mb-1">Step 3</span>
                <p className="text-xs text-slate-400">
                  Today, we partner with enterprises and NGOs to run real policies through our councils, identify
                  failure points, and apply "Turing Patches" before harm occurs.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-24">
        <div className="max-w-5xl mx-auto bg-slate-900/70 border border-slate-800 rounded-2xl px-6 py-8 md:px-10 md:py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="text-xl md:text-2xl font-semibold mb-2 text-white">
              Want to see how this looks in your world?
            </h2>
            <p className="text-slate-400 text-sm max-w-xl">
              Bring a real policy, and we'll run it through the Sovereign QI council together—showing where it's strong,
              where it breaks, and how to fix it.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild>
              <Link href="/demo">Watch the Live Demo</Link>
            </Button>
            <Button asChild variant="outline">
              <a href="mailto:hello@vectorforgood.com?subject=About%20Sovereign%20QI">
                Talk to the team
              </a>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}

