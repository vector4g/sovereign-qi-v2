import React from "react";
import { Metadata } from "next";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Live Demo – Sovereign QI Council Initiative",
  description:
    "See the Sovereign QI multi-agent council in action: council simulation, SISI scoring, human oversight, and the Turing Patch in real-time.",
};

export default function DemoPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      {/* Hero */}
      <section className="px-6 pt-16 pb-8">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4">
            Sovereign QI Council Initiative
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
              Live Simulation
            </span>
          </h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed mb-6">
            Watch a real policy (Identity‑Blind Travel Protocols) run through the 12‑agent council. See how the agents
            vote, where conflicts arise, and how a human chair applies the "Turing Patch" to preserve safety while
            fixing privacy leaks.
          </p>
          <div className="flex justify-center flex-wrap gap-3">
            <Button asChild variant="outline" size="sm">
              <Link href="/">← Back to home</Link>
            </Button>
            <Button asChild size="sm">
              <a href="mailto:hello@vectorforgood.com?subject=Sovereign%20QI%20Demo%20Walkthrough">
                Get a guided walkthrough
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Demo iframe */}
      <section className="px-6 pb-16">
        <div className="max-w-7xl mx-auto">
          <iframe
            src="/demo/sovereign-qi-investor.html"
            title="Sovereign QI Council Initiative Demo"
            className="w-full h-screen rounded-2xl border border-slate-800 shadow-2xl"
            style={{ minHeight: "900px" }}
          />
        </div>
      </section>

      {/* Context / explainer */}
      <section className="px-6 pb-24 bg-slate-900/40">
        <div className="max-w-5xl mx-auto pt-16 space-y-6 text-sm text-slate-300">
          <div>
            <h2 className="text-xl font-semibold mb-2 text-white">What you just saw</h2>
            <p className="text-slate-400 leading-relaxed">
              Sovereign QI was tasked with a high‑risk policy: deny travel to regions with hostile legislation if an
              employee's SISI (Social Impact Safety Index) drops below 65/100—without explicitly disclosing why.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-2 text-white">The conflict</h2>
            <ul className="text-slate-400 space-y-2 list-disc list-inside">
              <li>
                <strong>Rustin (Equity)</strong> wants to approve: the protective intent is sound, and staff traveling to
                hostile zones need shielding.
              </li>
              <li>
                <strong>Turing (Privacy)</strong> vetoes: auto‑denying based on SISI scores mathematically infers protected
                characteristics (sexual orientation), violating GDPR Art. 9 and privacy protocols.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-2 text-white">The solution: Turing Patch</h2>
            <p className="text-slate-400 leading-relaxed">
              The human chair (Chief People Officer) applied a "Turing Patch": the underlying protective logic remains
              unchanged (Rustin's requirement), but the denial reason is obfuscated to "Operational Security Level 4"
              instead of revealing the SISI score. This preserves safety while satisfying privacy constraints.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-2 text-white">Why this matters</h2>
            <ul className="text-slate-400 space-y-2 list-disc list-inside">
              <li>
                <strong>Without Sovereign QI:</strong> the policy rolls out, quietly infers sexual orientation, and
                exposes the company to GDPR fines and employee harm.
              </li>
              <li>
                <strong>With Sovereign QI:</strong> the conflict surfaces before deployment, humans design a fix, and the
                company ships a policy that protects staff *and* respects their privacy.
              </li>
            </ul>
          </div>

          <div className="border-t border-slate-800 pt-6 flex flex-wrap gap-3">
            <Button asChild>
              <a href="mailto:hello@vectorforgood.com?subject=Bring%20my%20policy%20to%20the%20council">
                Bring your own policy
              </a>
            </Button>
            <Button asChild variant="outline">
              <Link href="/product/sovereign-qi">Learn how it works</Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
