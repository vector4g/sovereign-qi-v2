import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Privacy Policy – Sovereign QI",
  description: "Privacy Policy for Sovereign QI by Vector for Good.",
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <section className="px-6 py-16">
        <div className="max-w-4xl mx-auto prose prose-invert max-w-none">
          <h1 className="text-4xl font-bold mb-2">Privacy Policy</h1>
          <p className="text-slate-400 mb-8">
            Last updated: February 2026
          </p>

          <h2>1. Introduction</h2>
          <p>
            Vector for Good OÜ ("we," "us," "our," or "Company") is committed to protecting your privacy and ensuring
            transparency about how we collect, use, and process personal data in connection with Sovereign QI.
          </p>
          <p>
            This Privacy Policy describes our practices regarding personal data and sensitive data subject to EU GDPR, CCPA,
            and other applicable data protection laws.
          </p>

          <h2>2. Data We Collect</h2>
          <h3>2.1 Account Information</h3>
          <p>
            When you sign up for Sovereign QI, we collect your name, email address, organization, and job title. This
            information is used to provision your account and provide support.
          </p>

          <h3>2.2 Policy Data</h3>
          <p>
            When you submit policies for council review, we collect the policy text, metadata (region, category, priority),
            and optional context about the decision (e.g., affected populations, legal constraints). This data is processed
            by our AI council agents to generate safety analysis.
          </p>

          <h3>2.3 Sensitive Data (Article 9 data)</h3>
          <p>
            If your policies reference protected characteristics (sexual orientation, gender identity, disability status,
            health data, etc.), we process this data only to the extent necessary to conduct safety analysis under GDPR
            Article 9(2)(h) (legitimate interests in health and safety). We apply technical and organizational measures to
            minimize exposure.
          </p>

          <h3>2.4 Usage Data</h3>
          <p>
            We log interactions with Sovereign QI (council simulations run, policies reviewed, human overrides applied,
            timestamp) for audit trails, product improvement, and compliance documentation.
          </p>

          <h2>3. How We Use Your Data</h2>
          <p>We use your data for:</p>
          <ul>
            <li>Providing Sovereign QI functionality (council simulation, SISI scoring, audit logging)</li>
            <li>Improving and debugging the Service</li>
            <li>Demonstrating compliance with EU AI Act Article 14 human-oversight requirements</li>
            <li>Communicating about your account, updates, and legal obligations</li>
            <li>Aggregated, anonymized analytics (never identifying individual policies or decisions)</li>
          </ul>

          <h2>4. Data Retention</h2>
          <p>
            We retain policy submissions and council outcomes for as long as your subscription is active, plus 7 years for
            audit trail and regulatory compliance (to address potential GDPR, NYC Local Law 144, and AI Act review requests).
            You may request deletion of your data at any time, subject to legal holds.
          </p>

          <h2>5. Data Sharing and Third Parties</h2>
          <p>
            We do not sell or rent your personal data. We may share data only with:
          </p>
          <ul>
            <li>
              <strong>Our AI service providers</strong> (Mistral, Anthropic, Gemini, etc.) under Data Processing
              Agreements that include Standard Contractual Clauses (SCCs) for EU-US data transfers
            </li>
            <li>
              <strong>Our hosting and cloud infrastructure providers</strong> (AWS, etc.) under similar DPAs and SCCs
            </li>
            <li>
              <strong>Law enforcement</strong> only when legally compelled by subpoena or court order
            </li>
          </ul>

          <h2>6. Your Rights (GDPR & CCPA)</h2>
          <h3>Under GDPR (EU residents):</h3>
          <ul>
            <li><strong>Right of Access:</strong> Request a copy of all data we hold about you</li>
            <li><strong>Right to Rectification:</strong> Correct inaccurate or incomplete data</li>
            <li><strong>Right to Erasure:</strong> Request deletion of your data (subject to legal holds)</li>
            <li><strong>Right to Restrict Processing:</strong> Ask us to limit how we use your data</li>
            <li><strong>Right to Portability:</strong> Receive your data in a structured, portable format</li>
            <li><strong>Right to Object:</strong> Object to our processing of your data</li>
          </ul>

          <h3>Under CCPA (California residents):</h3>
          <ul>
            <li><strong>Right to Know:</strong> Request what personal information we collect and how we use it</li>
            <li><strong>Right to Delete:</strong> Request deletion of personal data (with exceptions)</li>
            <li><strong>Right to Opt-Out:</strong> Opt out of data sales (we do not sell personal data)</li>
          </ul>

          <h2>7. Data Security</h2>
          <p>
            We implement technical and organizational safeguards to protect your data, including:
          </p>
          <ul>
            <li>Encryption in transit (TLS 1.3) and at rest (AES-256)</li>
            <li>Role-based access control (RBAC) for internal staff</li>
            <li>Regular security audits and penetration testing</li>
            <li>Incident response procedures and breach notification protocols</li>
          </ul>
          <p>
            No system is completely secure. We encourage you to use strong passwords and notify us immediately of any
            unauthorized access.
          </p>

          <h2>8. International Transfers</h2>
          <p>
            Vector for Good is headquartered in Estonia (EU). If you are outside the EU, your data may be transferred to
            and processed in EU jurisdiction. For such transfers, we rely on Standard Contractual Clauses (SCCs) and
            adequacy decisions recognized by regulators.
          </p>

          <h2>9. Children's Privacy</h2>
          <p>
            Sovereign QI is not intended for individuals under the age of 18. We do not knowingly collect data from
            children. If we become aware that a child has provided us with personal data, we will delete such data and
            terminate the child's account.
          </p>

          <h2>10. Changes to This Privacy Policy</h2>
          <p>
            We may update this Privacy Policy periodically. Material changes will be communicated via email or in-app
            notice. Continued use of Sovereign QI after changes constitutes acceptance of the updated Privacy Policy.
          </p>

          <h2>11. Data Protection Officer & Contacts</h2>
          <p>
            For questions about this Privacy Policy, requests to exercise your rights, or to report a data breach, contact:
          </p>
          <ul>
            <li>
              <strong>Email:</strong>{" "}
              <a href="mailto:privacy@vectorforgood.com" className="text-blue-400 hover:text-blue-300">
                privacy@vectorforgood.com
              </a>
            </li>
            <li>
              <strong>Mailing Address:</strong> Vector for Good OÜ, Tallinn, Estonia
            </li>
            <li>
              <strong>Data Protection Authority (EU):</strong> If you believe we have violated your rights, you may lodge a
              complaint with your national data protection authority.
            </li>
          </ul>

          <div className="mt-10 pt-6 border-t border-slate-800 flex gap-4">
            <Link href="/legal/terms" className="text-blue-400 hover:text-blue-300 underline">
              ← Read Terms of Service
            </Link>
            <Link href="/legal/ai-oversight" className="text-blue-400 hover:text-blue-300 underline">
              Read AI Oversight Policy →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
