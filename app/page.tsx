"use client";

import React, { useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import { OpeningEnvelope } from "@/components/OpeningEnvelope";
import { HeroSection } from "@/components/HeroSection";
import { FloatingMusicButton } from "@/components/FloatingMusicButton";
import { ParchmentBackdrop } from "@/components/ParchmentBackdrop";

export default function Home() {
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);
  const [envelopeKey, setEnvelopeKey] = useState(0);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const nextSectionRef = useRef<HTMLElement>(null);

  const handleOpenEnvelope = () => {
    setIsEnvelopeOpen(true);
    setIsMusicPlaying(true);
  };

  const handleReplayEnvelope = () => {
    window.scrollTo(0, 0);
    setEnvelopeKey((prev) => prev + 1);
    setIsEnvelopeOpen(false);
  };

  const handleScrollNext = () => {
    nextSectionRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="flex min-h-[100svh] items-start justify-center bg-[#EBDCB9]">
      {/* Centered 480px Mobile Invitation Frame */}
      <main className="relative min-h-[100svh] w-full max-w-[min(100%,65svh)] overflow-x-hidden bg-[#F8F3EA] shadow-[0_0_80px_rgba(40,10,15,0.25)] min-[1025px]:max-w-[480px]">
        <OpeningEnvelope
          key={envelopeKey}
          isOpen={isEnvelopeOpen}
          onOpen={handleOpenEnvelope}
        />

        {/* Phase 2: Main Hero */}
        <HeroSection
          isRevealed={isEnvelopeOpen}
          onScrollNext={handleScrollNext}
        />

        {/* Placeholder Shell for Phase 3 (Our Sacred Story) */}
        <section
          ref={nextSectionRef}
          aria-label="Phase 3 Placeholder - Our Sacred Story"
          className="relative flex min-h-[55svh] flex-col items-center justify-center border-t border-[#C5A059]/30 px-6 py-16 text-center"
        >
          <ParchmentBackdrop variant="section" />
          <div className="relative z-10 flex max-w-[340px] flex-col items-center gap-4">
            <p className="font-[family-name:var(--font-cinzel)] text-[11px] font-bold tracking-[0.3em] text-[#8B6834] uppercase">
              PHASE 2 COMPLETE
            </p>
            <h2 className="font-[family-name:var(--font-forum)] text-3xl text-[#731924]">
              Ready for Phase 3
            </h2>
            <p className="font-[family-name:var(--font-cormorant)] text-[17px] italic leading-relaxed text-[#352520]">
              Share the screenshot for &ldquo;Our Sacred Story&rdquo; whenever
              you would like to examine and build the next section.
            </p>
            <button
              type="button"
              onClick={handleReplayEnvelope}
              className="mt-2 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#C5A059]/60 bg-[#FAF6EF] px-5 py-2.5 font-[family-name:var(--font-cinzel)] text-[11px] font-bold tracking-[0.2em] text-[#731924] uppercase shadow-sm transition hover:bg-[#F3EAE0]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Replay Opening Card
            </button>
          </div>
        </section>
      </main>

      <FloatingMusicButton
        isPlaying={isMusicPlaying}
        onToggle={() => setIsMusicPlaying((prev) => !prev)}
      />
    </div>
  );
}
