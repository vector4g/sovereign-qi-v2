import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Sovereign QI Product – Multi-Agent Safety Council",
  description:
    "Deep dive into Sovereign QI: the multi-agent AI safety council, SISI safety index, and human oversight engine that stress-tests high-risk decisions before people pay the price.",
};

export default function SovereignQIProductPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      {/* Hero */}
      <section className="px-6 pt-24 pb-10">
        <div className="max-w-5xl mx-auto">
          <Badge
            variant="outline"
            className="mb-3 font-mono tracking-[0.25em] uppercase text-blue-300 bg-blue-900/30 border-blue-500/30"
          >
            Product · Sovereign QI
          </Badge>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4">
            The sovereign safety council
            <br />
            for high‑risk decisions.
          </h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed mb-6">
            Sovereign QI combines a multi‑agent AI council, the SISI safety index, and enforced human oversight so you
            can rehearse policies in a digital twin before they ever touch your people.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button asChild>
              <Link href="/demo">Watch the Council Run</Link>
            </Button>
            <Button asChild variant="outline">
              <a href="mailto:hello@vectorforgood.com?subject=Sovereign%20QI%20Product%20Briefing">
                Talk to Product
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Section: Council, SISI, Human Chair */}
      <section className="px-6 pb-20">
        <div className="max-w-6xl mx-auto grid gap-10 lg:grid-cols-[1.2fr,1fr]">
          {/* Left: Explanatory blocks */}
          <div className="space-y-8">
            {/* Council */}
            <div>
              <h2 className="text-xl sm:text-2xl font-semibold mb-2">Multi‑agent safety council</h2>
              <p className="text-slate-400 text-sm leading-relaxed mb-3">
                At the core of Sovereign QI is a 12‑agent council of specialized AI systems—Privacy, Equity, LGBTQ+
                Veto, Systems Design, Travel Safety, Crisis Ops and more—that simulate the impact of each high‑risk
                decision.
              </p>
              <p className="text-slate-400 text-sm leading-relaxed mb-3">
                Each agent runs its own checks over your policies, data and context, then casts a vote. Decisions need
                at least 85% agreement to auto‑approve—otherwise they are halted for human review.
              </p>
              <p className="text-[11px] text-slate-500 font-mono">
                Example council: Mistral (Privacy), Anthropic (Equity), Gemini (Risk Data), Llama 3 (Core Logic), Nvidia
                (Simulation), Hume (Empathy), plus domain‑specific agents.
              </p>
            </div>

            {/* SISI */}
            <div>
              <h2 className="text-xl sm:text-2xl font-semibold mb-2">SISI: Social Impact Safety Index</h2>
              <p className="text-slate-400 text-sm leading-relaxed mb-3">
                The Social Impact Safety Index (SISI) turns lived experience, legal risk and intersectional identity
                into a single signal between 0–100. It reflects the gap between "what the law says" and "what actually
                happens" on the ground.
              </p>
              <p className="text-slate-400 text-sm leading-relaxed mb-3">
                Sovereign QI uses SISI as an input to route or deny high‑risk decisions—like travel to hostile regions
                for queer employees—without exposing people's identities.
              </p>
              <p className="text-[11px] text-slate-500 font-mono">
                Example: IF SISI &lt; 65 for a given route THEN require additional safeguards or auto‑deny with a neutral
                "Operational Risk" reason code.
              </p>
            </div>

            {/* Human oversight */}
            <div>
              <h2 className="text-xl sm:text-2xl font-semibold mb-2">Human chair & audit‑ready oversight</h2>
              <p className="text-slate-400 text-sm leading-relaxed mb-3">
                When the council cannot reach the 85% threshold, the case is escalated to a human chair who can override,
                adjust or block the AI output. Every intervention writes a diff and audit trail for regulators and
                internal governance.
              </p>
              <p className="text-slate-400 text-sm leading-relaxed mb-3">
                This aligns with EU AI Act Article 14 requirements for human oversight of high‑risk systems: humans can
                monitor the system, correctly interpret its output, and decide to disregard, override or reverse it when
                necessary.
              </p>
              <p className="text-[11px] text-slate-500 font-mono">
                Example: "Turing Patch" replaces a privacy‑leaking denial reason with a neutral operational risk code,
                while preserving the protective behavior and documenting the change.
              </p>
            </div>
          </div>

          {/* Right: Quick "spec sheet" card */}
          <aside className="bg-slate-900/70 border border-slate-800 rounded-2xl p-6 space-y-5 h-fit">
            <h3 className="text-sm font-semibold text-slate-100 mb-1">Sovereign QI at a glance</h3>
            <div className="space-y-3 text-xs text-slate-300">
              <div className="flex justify-between">
                <span className="text-slate-500">Council size</span>
                <span className="font-mono">12 agents (extensible)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Consensus rule</span>
                <span className="font-mono">≥ 85% → Auto‑approve</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Oversight</span>
                <span className="font-mono">Human chair (Art. 14)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Core signals</span>
                <span className="font-mono">SISI, policy metadata, context</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Audit</span>
                <span className="font-mono">Policy diffs + hash logs</span>
              </div>
            </div>
            <div className="border-t border-slate-800 pt-4 text-xs text-slate-400 space-y-1">
              <p>Designed for:</p>
              <ul className="list-disc list-inside space-y-1">
                <li>HR, Risk and Security leaders</li>
                <li>Global mobility and travel teams</li>
                <li>Vendors and third‑party risk officers</li>
              </ul>
            </div>
            <div className="pt-4 border-t border-slate-800">
              <Button asChild className="w-full" size="sm">
                <Link href="/demo">See the council in action</Link>
              </Button>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
