import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

export const metadata: Metadata = {
  title: "AI Safety & Human Oversight – Sovereign QI",
  description:
    "Learn how Sovereign QI is designed around human oversight, auditability, and queer safety, in line with EU AI Act Article 14.",
};

export default function AiOversightPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      {/* Hero */}
      <section className="px-6 pt-24 pb-10">
        <div className="max-w-4xl mx-auto">
          <Badge
            variant="outline"
            className="mb-3 font-mono tracking-[0.25em] uppercase text-blue-300 bg-blue-900/30 border-blue-500/30"
          >
            Legal · AI Safety & Human Oversight
          </Badge>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4">
            How we keep Sovereign QI
            <br />
            governable and human‑led.
          </h1>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            Sovereign QI is designed so that high‑risk decisions are never left to AI alone. Humans stay in control,
            with clear visibility into how decisions are made and the power to change them.
          </p>
        </div>
      </section>

      {/* Core principles */}
      <section className="px-6 pb-16">
        <div className="max-w-5xl mx-auto space-y-8">
          <div>
            <h2 className="text-xl sm:text-2xl font-semibold mb-2">Our AI safety & oversight principles</h2>
            <p className="text-slate-400 text-sm leading-relaxed mb-3">
              We treat Sovereign QI as a high‑risk AI system in the sense of the EU AI Act, and we design it so that it
              can be effectively overseen by natural persons throughout its use.
            </p>
            <p className="text-slate-400 text-sm leading-relaxed mb-3">In practice, this means:</p>
            <ul className="mt-3 space-y-2 text-sm text-slate-300 list-disc list-inside">
              <li>Humans define the policies, thresholds, and escalation rules.</li>
              <li>Humans can monitor the council's behavior and see why it reached a given result.</li>
              <li>Humans can decide to disregard, override, or reverse an AI‑proposed outcome.</li>
              <li>Every change is logged, diffed, and auditable for internal and external review.</li>
            </ul>
          </div>

          {/* Article 14 mapping */}
          <Card className="bg-slate-900/70 border-slate-800">
            <CardHeader>
              <CardTitle className="text-sm font-semibold text-slate-100">
                Alignment with EU AI Act Article 14 (Human oversight)
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-slate-400">
              <p className="text-xs leading-relaxed">
                Article 14 requires that high‑risk AI systems be designed and developed so they can be effectively
                overseen by natural persons, with the goal of preventing or minimising risks to health, safety, and
                fundamental rights.
              </p>
              <p className="text-xs leading-relaxed">It further specifies that human overseers must be able to:</p>
              <ul className="text-xs text-slate-300 list-disc list-inside space-y-1">
                <li>Understand how the system works at a level appropriate to their role.</li>
                <li>Correctly interpret the system's output, using available tools and explanations.</li>
                <li>Decide, in a given situation, not to use the system or to disregard, override, or reverse its output.</li>
                <li>Intervene in the system's operation or stop it and bring it to a safe state (via escalation or halt).</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* How Sovereign QI implements this */}
      <section className="px-6 pb-16 bg-slate-950">
        <div className="max-w-5xl mx-auto grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="text-xl sm:text-2xl font-semibold mb-2">What this means in Sovereign QI</h2>
            <ul className="space-y-3 text-sm text-slate-300">
              <li>
                <strong className="font-semibold text-slate-100">Multi‑agent council with visible votes.</strong> Every
                high‑risk decision is processed by a council of agents whose votes and rationales are exposed in the UI,
                so overseers can see why a case was blocked or approved.
              </li>
              <li>
                <strong className="font-semibold text-slate-100">Threshold‑based auto‑approval.</strong> Decisions only
                auto‑approve when the council reaches a defined consensus threshold (e.g. 85%). Below that, they are
                automatically halted for human review instead of silently proceeding.
              </li>
              <li>
                <strong className="font-semibold text-slate-100">Human chair with override authority.</strong> Escalated
                cases are routed to a human chair who can apply corrections—such as a "Turing Patch" that preserves
                safety while removing privacy leaks—and their actions become the source of truth.
              </li>
              <li>
                <strong className="font-semibold text-slate-100">Audit‑ready logs and diffs.</strong> Sovereign QI
                records policy versions, council outcomes, human interventions, and reason codes as structured logs so
                you can demonstrate oversight to regulators, auditors, and internal risk committees.
              </li>
            </ul>
          </div>

          <Card className="bg-slate-900/70 border-slate-800 h-fit">
            <CardHeader>
              <CardTitle className="text-sm font-semibold text-slate-100">
                Queer safety and intersectional risk
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <p className="text-slate-400 leading-relaxed">
                Many real‑world risks are not visible in statutes or datasets alone—especially for queer, trans, and other
                marginalized communities. Sovereign QI is designed so that those risks become central to oversight, not
                edge cases.
              </p>
              <ul className="space-y-2 text-sm text-slate-300 list-disc list-inside">
                <li>Dedicated agents (e.g. LGBTQ+ Veto, Equity) can block or veto harmful policies.</li>
                <li>SISI scores reflect lived experience and legal context, not just formal compliance.</li>
                <li>Human chairs can see when a denial reason might "out" someone and apply a patch before deployment.</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Responsibilities & contact */}
      <section className="px-6 pb-24">
        <div className="max-w-5xl mx-auto border-t border-slate-800 pt-10 space-y-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-semibold mb-2 text-white">Roles & responsibilities</h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              Our customers remain the ultimate owners of how Sovereign QI is deployed in their environments. We support
              them with configuration, documentation, and governance patterns, but each organization must assign qualified
              human overseers with appropriate authority, competence, and training to supervise high‑risk use‑cases, as
              required under the AI Act.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-3">Common oversight questions</h3>
            <Accordion type="single" collapsible className="w-full text-sm text-slate-300">
              <AccordionItem value="faq-1">
                <AccordionTrigger>
                  Who is responsible for human oversight in my organization?
                </AccordionTrigger>
                <AccordionContent>
                  You assign qualified overseers—typically from Risk, Compliance, or HR—who have authority and competence to
                  monitor the system, understand its outputs, and make override decisions. We provide documentation and
                  training to support this.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-2">
                <AccordionTrigger>
                  Can we demonstrate AI Act compliance using Sovereign QI's audit logs?
                </AccordionTrigger>
                <AccordionContent>
                  Yes. Sovereign QI records council votes, human interventions, policy diffs, and reason codes so you can
                  show regulators and internal audit that high‑risk decisions were properly overseen and that humans had
                  visibility and override power.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-3">
                <AccordionTrigger>
                  What happens if Sovereign QI makes a mistake?
                </AccordionTrigger>
                <AccordionContent>
                  Humans can override any outcome. The system is designed to surface conflicts (when council consensus drops
                  below 85%) so humans review ambiguous cases. Every override is logged with the reason, creating an audit
                  trail for future improvement and compliance review.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-4">
                <AccordionTrigger>
                  How do you ensure queer safety doesn't get "overridden away"?
                </AccordionTrigger>
                <AccordionContent>
                  We design the council so that agents like LGBTQ+ Veto and Equity have first-class voting power. Human
                  chairs are trained on intersectional risk. And the system logs *why* an override happened, so you can
                  audit whether overrides are eroding safety protections over time.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>

          <div className="pt-4 border-t border-slate-800">
            <h3 className="text-lg font-semibold mb-3">Questions from legal, risk, or compliance?</h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-4">
              We regularly work with in‑house counsel, risk, and audit teams to map Sovereign QI to their internal AI
              governance frameworks, ESG commitments, and regulatory obligations.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild>
                <Link href="/demo">View the oversight demo</Link>
              </Button>
              <Button asChild variant="outline">
                <a href="mailto:legal@vectorforgood.com?subject=AI%20Oversight%20%2F%20Sovereign%20QI">
                  Contact our team
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
