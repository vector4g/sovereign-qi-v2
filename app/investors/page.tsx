import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Investors – Vector for Good",
  description:
    "Investor overview for Vector for Good and Sovereign QI: market, regulatory moat, and product vision.",
};

export default function InvestorsPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      {/* Hero */}
      <section className="pt-24 pb-16 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <Badge
            variant="outline"
            className="inline-block px-3 py-1 bg-blue-900/30 text-blue-400 rounded-full text-xs font-bold mb-6 tracking-wide border border-blue-500/20"
          >
            Built in Estonia · EU AI Act Ready
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            The social operating system <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
              for Fortune 50.
            </span>
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto mb-8 leading-relaxed">
            Vector for Good is building a sovereign AI safety council that stress‑tests high‑risk decisions
            against queer safety, ESG and EU AI Act Article 14—before people pay the price.
          </p>
          <div className="flex justify-center gap-4">
            <Button asChild size="lg">
              <Link href="/demo">Run Live Demo</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-slate-700 bg-slate-800 hover:bg-slate-700"
            >
              <a href="mailto:investors@vectorforgood.com?subject=Data%20Room%20Access">
                Request Data Room
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Council band */}
      <section className="border-y border-slate-800 bg-slate-900/50 py-10">
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-center text-sm font-mono text-slate-500 mb-6 uppercase tracking-widest">
            Governed by 12 sovereign agents · ≥85% consensus for auto‑approval · Human chair for conflicts
          </p>
          <div className="flex justify-center flex-wrap gap-6 opacity-80 transition-all duration-500">
            {["Rustin · Equity", "Turing · Privacy", "Rivera · LGBTQ+ Veto", "Grandin · Systems", "SISI · Travel Safety"].map(
              (agent) => (
                <div key={agent} className="flex items-center gap-2 text-slate-300 text-sm font-semibold">
                  <div className="h-1.5 w-1.5 bg-blue-500 rounded-full" />
                  {agent}
                </div>
              ),
            )}
          </div>
        </div>
      </section>

      {/* Metrics / thesis */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
          <Card className="bg-slate-900/70 border-slate-800">
            <CardHeader>
              <CardTitle className="text-4xl font-bold text-white mb-2">$91B</CardTitle>
              <CardDescription className="text-xs uppercase tracking-wide text-slate-400">
                Combined TAM
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-slate-500 text-sm">
                Converging markets of GRC, corporate travel security and AI governance.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/70 border-slate-800">
            <CardHeader>
              <CardTitle className="text-4xl font-bold text-white mb-2">Art. 14</CardTitle>
              <CardDescription className="text-xs uppercase tracking-wide text-slate-400">
                Regulatory moat
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-slate-500 text-sm">
                Architected for EU AI Act human‑oversight mandates—humans can monitor, interpret and override system
                outputs for high‑risk use cases.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/70 border-slate-800">
            <CardHeader>
              <CardTitle className="text-4xl font-bold text-white mb-2">SISI</CardTitle>
              <CardDescription className="text-xs uppercase tracking-wide text-slate-400">
                Proprietary IP
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-slate-500 text-sm">
                The “Waze‑for‑Safety” index that encodes lived experience and legal risk into travel and policy decisions.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="px-6 pb-24">
        <div className="max-w-5xl mx-auto bg-slate-900/70 border border-slate-800 rounded-2xl px-6 py-8 md:px-10 md:py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="text-xl md:text-2xl font-semibold mb-2 text-white">
              Want to explore a design partnership?
            </h2>
            <p className="text-slate-400 text-sm max-w-xl">
              We’re partnering with a small group of enterprises to prove that councils like Sovereign QI can prevent
              harm and create a defensible compliance story at the same time.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild>
              <a href="mailto:investors@vectorforgood.com?subject=Sovereign%20QI%20Design%20Partner">
                Talk to the founders
              </a>
            </Button>
            <Button asChild variant="outline">
              <Link href="/demo">Watch the live demo</Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
