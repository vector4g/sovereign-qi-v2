"use client";

import React, { useState } from "react";
import Link from "next/link";
import CouncilDemoMini from "./components/CouncilDemoMini";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  const [videoHovered, setVideoHovered] = useState(false);

  return (
    <main className="bg-black text-white overflow-hidden">
      {/* Hero Section - Full Screen */}
      <section className="relative h-screen flex items-end justify-center pb-20 overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-black to-black opacity-60 z-10" />
        <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-bl from-blue-600/20 to-transparent blur-3xl" />

        {/* Content */}
        <div className="relative z-20 max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-7xl md:text-8xl lg:text-9xl font-black tracking-tighter leading-[1.1] mb-8">
            <span className="block">Test</span>
            <span className="block">Policies</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
              Before Risk
            </span>
          </h1>

          <p className="text-base md:text-lg text-slate-300 max-w-2xl mx-auto mb-12 font-light leading-relaxed">
            Sovereign QI is an AI safety council that stress-tests your high-risk policies before deployment. Travel. HR.
            Vendor decisions. All evaluated by 12 specialized agents under human oversight.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button
              asChild
              className="bg-white text-black hover:bg-slate-100 font-bold px-12 py-4 rounded-none text-base h-auto tracking-wider"
            >
              <Link href="/demo">WATCH DEMO</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="border border-slate-600 text-white hover:border-white hover:bg-white/5 font-bold px-12 py-4 rounded-none text-base h-auto tracking-wider"
            >
              <a href="mailto:hello@vectorforgood.com">CONTACT US</a>
            </Button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20">
          <div className="flex flex-col items-center gap-2">
            <span className="text-xs text-slate-400 uppercase tracking-widest">Scroll</span>
            <div className="w-px h-8 bg-gradient-to-b from-slate-400 to-transparent animate-pulse" />
          </div>
        </div>
      </section>

      {/* Demo Section - Full Width Visual */}
      <section className="relative py-32 px-6 bg-black border-t border-slate-800/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            {/* Left: Text */}
            <div className="space-y-8">
              <div>
                <p className="text-xs text-slate-500 uppercase tracking-[0.2em] mb-4">Interactive Council</p>
                <h2 className="text-5xl md:text-6xl font-black tracking-tight leading-tight mb-4">
                  See the Council Work
                </h2>
                <p className="text-lg text-slate-300 font-light leading-relaxed">
                  Watch 12 AI agents evaluate a real policy in real-time. They vote. They disagree. A human chair
                  resolves conflicts. Full audit trail recorded.
                </p>
              </div>

              <div className="space-y-4 pt-4">
                <div className="flex gap-4">
                  <div className="w-1 bg-gradient-to-b from-blue-500 to-transparent" />
                  <div>
                    <p className="font-bold text-sm text-white">Council Consensus</p>
                    <p className="text-sm text-slate-400">≥85% required for auto-approval</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-1 bg-gradient-to-b from-cyan-500 to-transparent" />
                  <div>
                    <p className="font-bold text-sm text-white">Human Oversight</p>
                    <p className="text-sm text-slate-400">Humans can override any decision</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-1 bg-gradient-to-b from-purple-500 to-transparent" />
                  <div>
                    <p className="font-bold text-sm text-white">SISI Intelligence</p>
                    <p className="text-sm text-slate-400">Safety scores reflect lived reality</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Demo */}
            <div className="relative">
              <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-8 backdrop-blur">
                <CouncilDemoMini />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works - Minimal Section */}
      <section className="py-32 px-6 bg-gradient-to-b from-black via-slate-950 to-black border-t border-slate-800/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-6xl md:text-7xl font-black tracking-tight mb-20 text-center">How It Works</h2>

          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                num: "01",
                title: "Multi-Agent Council",
                desc: "Mistral, Anthropic, Gemini, Llama 3, and 8 more specialized agents evaluate policies from different perspectives.",
              },
              {
                num: "02",
                title: "SISI Safety Index",
                desc: "Social Impact Safety Index encodes lived experience into a 0–100 risk score. Not just laws—what actually happens.",
              },
              {
                num: "03",
                title: "Human Chair Oversight",
                desc: "Conflicts escalate to a human chair who reviews, applies 'Turing Patches' to fix privacy leaks, and logs everything.",
              },
            ].map((item, i) => (
              <div key={i} className="border-l border-slate-700 pl-8 py-4">
                <p className="text-5xl font-black text-slate-700 mb-6">{item.num}</p>
                <h3 className="text-2xl font-bold mb-4 text-white">{item.title}</h3>
                <p className="text-slate-400 text-base leading-relaxed font-light">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enterprise Use Cases */}
      <section className="py-32 px-6 bg-black border-t border-slate-800/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-6xl md:text-7xl font-black tracking-tight mb-20 text-center">Built for Enterprise</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: "✈️",
                title: "Global Travel",
                desc: "Block high-risk travel without exposing identity. SISI-based routing for employee safety.",
              },
              {
                icon: "🏢",
                title: "HR Policies",
                desc: "Test hiring, benefits, promotions. Find bias and impact before rollout affects real people.",
              },
              {
                icon: "🤝",
                title: "Vendor Assessment",
                desc: "Evaluate third-party policies through safety, compliance, and intersectional risk lens.",
              },
            ].map((use, i) => (
              <div
                key={i}
                className="bg-gradient-to-br from-slate-900/50 to-black border border-slate-800 p-8 hover:border-slate-700 transition-all"
              >
                <div className="text-5xl mb-6">{use.icon}</div>
                <h3 className="text-2xl font-bold mb-3 text-white">{use.title}</h3>
                <p className="text-slate-400 leading-relaxed font-light">{use.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-20 px-6 bg-black border-y border-slate-800/50">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-3xl mb-2">⚖️</p>
              <p className="text-xs text-slate-400 uppercase tracking-wider">EU AI Act Art. 14</p>
            </div>
            <div>
              <p className="text-3xl mb-2">🏙️</p>
              <p className="text-xs text-slate-400 uppercase tracking-wider">NYC Local Law 144</p>
            </div>
            <div>
              <p className="text-3xl mb-2">🏳️‍🌈</p>
              <p className="text-xs text-slate-400 uppercase tracking-wider">Queer Safety First</p>
            </div>
            <div>
              <p className="text-3xl mb-2">🔒</p>
              <p className="text-xs text-slate-400 uppercase tracking-wider">GDPR Art. 9 Ready</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative py-40 px-6 bg-black">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10 opacity-50" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-6xl md:text-7xl font-black tracking-tight mb-8">Ready?</h2>
          <p className="text-xl text-slate-300 mb-12 font-light max-w-2xl mx-auto">
            See how Sovereign QI identifies policy gaps before they harm your people.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button
              asChild
              className="bg-white text-black hover:bg-slate-100 font-bold px-12 py-4 rounded-none text-base h-auto tracking-wider"
            >
              <Link href="/demo">WATCH LIVE DEMO</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="border border-slate-600 text-white hover:border-white hover:bg-white/5 font-bold px-12 py-4 rounded-none text-base h-auto tracking-wider"
            >
              <a href="mailto:hello@vectorforgood.com">START PILOT</a>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
