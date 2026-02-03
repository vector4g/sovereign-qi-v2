import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Terms of Service – Sovereign QI",
  description: "Terms of Service for Sovereign QI by Vector for Good.",
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <section className="px-6 py-16">
        <div className="max-w-4xl mx-auto prose prose-invert max-w-none">
          <h1 className="text-4xl font-bold mb-2">Terms of Service</h1>
          <p className="text-slate-400 mb-8">
            Last updated: February 2026
          </p>

          <h2>1. Acceptance of Terms</h2>
          <p>
            By accessing and using Sovereign QI (the "Service"), you agree to be bound by these Terms of Service and all
            applicable laws and regulations. If you do not agree with any part of these terms, you may not use the Service.
          </p>

          <h2>2. Service Description</h2>
          <p>
            Sovereign QI is a multi-agent AI safety council platform that helps organizations stress-test high-risk
            policies (travel, HR, vendor decisions) against queer safety, ESG, and EU AI Act Article 14 requirements
            before deployment.
          </p>

          <h2>3. Use License</h2>
          <p>
            Permission is granted to temporarily download one copy of the materials (information or software) on Sovereign
            QI for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of
            title, and under this license you may not:
          </p>
          <ul>
            <li>Modify or copy the materials</li>
            <li>Use the materials for any commercial purpose or for any public display</li>
            <li>Attempt to decompile or reverse engineer any software contained on the Service</li>
            <li>Remove any copyright or other proprietary notations from the materials</li>
            <li>Transfer the materials to another person or "mirror" the materials on any other server</li>
          </ul>

          <h2>4. Data Privacy and Security</h2>
          <p>
            Your use of Sovereign QI is also governed by our Privacy Policy. We are committed to protecting your data in
            accordance with GDPR, CCPA, and other applicable data protection laws. Sensitive policy data you submit is
            processed by our council agents and human overseers under strict confidentiality agreements.
          </p>

          <h2>5. Human Oversight and AI Governance</h2>
          <p>
            Sovereign QI is designed for human oversight under EU AI Act Article 14. You are responsible for:
          </p>
          <ul>
            <li>Assigning qualified human overseers with authority to monitor and override system outputs</li>
            <li>Ensuring overseers understand how the council works and can correctly interpret its decisions</li>
            <li>Maintaining audit logs and governance documentation for regulatory compliance</li>
            <li>Not relying on automated outcomes without human review, especially for high-risk decisions</li>
          </ul>

          <h2>6. Limitation of Liability</h2>
          <p>
            In no event shall Vector for Good, its directors, employees, or agents be liable to you for any damages
            (actual, direct, indirect, special, or consequential) arising from your use of Sovereign QI, even if we have
            been advised of the possibility of such damages.
          </p>
          <p>
            You acknowledge that Sovereign QI provides recommendations and analysis to support human decision-making, not
            final decisions. All high-risk policy changes remain your responsibility.
          </p>

          <h2>7. Indemnification</h2>
          <p>
            You agree to indemnify and hold harmless Vector for Good from any claims, losses, or expenses (including
            attorney's fees) arising from your use of the Service or violation of these Terms.
          </p>

          <h2>8. Modifications to Terms</h2>
          <p>
            Vector for Good may modify these Terms at any time. Continued use of the Service after modifications
            constitutes acceptance of the updated Terms. We will notify you of material changes via email or in-app notice.
          </p>

          <h2>9. Termination</h2>
          <p>
            We may suspend or terminate your access to Sovereign QI at any time, with or without cause, and with or
            without notice, in our sole discretion. Upon termination, your right to use the Service will immediately cease.
          </p>

          <h2>10. Governing Law</h2>
          <p>
            These Terms are governed by and construed in accordance with the laws of Estonia, without regard to its
            conflict of laws principles. Any legal action or proceeding arising under or relating to these Terms shall be
            brought exclusively in the courts located in Tallinn, Estonia.
          </p>

          <h2>11. Contact</h2>
          <p>
            If you have questions about these Terms, please contact us at{" "}
            <a href="mailto:legal@vectorforgood.com" className="text-blue-400 hover:text-blue-300">
              legal@vectorforgood.com
            </a>
            .
          </p>

          <div className="mt-10 pt-6 border-t border-slate-800">
            <Link href="/legal/privacy" className="text-blue-400 hover:text-blue-300 underline">
              ← Read Privacy Policy
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
