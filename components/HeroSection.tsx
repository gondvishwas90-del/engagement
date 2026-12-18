"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { RosePetals } from "./RosePetals";

interface HeroSectionProps {
  isRevealed: boolean;
  onScrollNext?: () => void;
}

function LotusDivider({ widthClass = "w-[110px]" }: { widthClass?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`mx-auto my-[6px] flex items-center justify-center gap-2 ${widthClass}`}
    >
      <span className="h-[0.8px] flex-1 bg-[#C5A059]/65" />
      <svg
        width="26"
        height="13"
        viewBox="0 0 32 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        {/* Center petal */}
        <path
          d="M16 1C18 4.8 18.4 9.5 16 13.5C13.6 9.5 14 4.8 16 1Z"
          fill="#C5A059"
        />
        {/* Left curved petal */}
        <path
          d="M14.8 13.6C10.8 12.2 8.2 8.8 7.5 4.8C11.2 5.9 13.6 9.2 14.8 13.6Z"
          fill="#C5A059"
          opacity="0.9"
        />
        {/* Right curved petal */}
        <path
          d="M17.2 13.6C21.2 12.2 23.8 8.8 24.5 4.8C20.8 5.9 18.4 9.2 17.2 13.6Z"
          fill="#C5A059"
          opacity="0.9"
        />
        {/* Outer base sepals */}
        <path
          d="M14 14.4C10.2 15 6.8 14.1 4.6 12.1C8 11.9 11.2 12.8 14 14.4Z"
          fill="#C5A059"
          opacity="0.72"
        />
        <path
          d="M18 14.4C21.8 15 25.2 14.1 27.4 12.1C24 11.9 20.8 12.8 18 14.4Z"
          fill="#C5A059"
          opacity="0.72"
        />
      </svg>
      <span className="h-[0.8px] flex-1 bg-[#C5A059]/65" />
    </div>
  );
}

function ShimmerCoupleName({
  name,
  delayed = false,
}: {
  name: string;
  delayed?: boolean;
}) {
  return (
    <span className="relative block leading-none">
      {/* Base crimson maroon typography */}
      <span className="relative z-[1] block font-[family-name:var(--font-forum)] text-[35px] leading-none tracking-[0.08em] text-[#731924] uppercase min-[420px]:text-[44px]">
        {name}
      </span>
      {/* Animated 110deg pale-gold metallic sheen overlay */}
      <span
        aria-hidden="true"
        className={`hero-name-sweep pointer-events-none absolute inset-0 z-[2] block font-[family-name:var(--font-forum)] text-[35px] leading-none tracking-[0.08em] uppercase min-[420px]:text-[44px] ${
          delayed ? "hero-name-sweep-delayed" : ""
        }`}
      >
        {name}
      </span>
    </span>
  );
}

const staggerItem = (index: number, isRevealed: boolean) => ({
  initial: { opacity: 0, y: 12 },
  animate: isRevealed
    ? { opacity: 1, y: 0 }
    : { opacity: 0, y: 12 },
  transition: {
    duration: 0.78,
    delay: 0.1 + index * 0.16,
    ease: [0.22, 1, 0.36, 1] as const,
  },
});

export function HeroSection({ isRevealed, onScrollNext }: HeroSectionProps) {
  return (
    <section
      aria-label="Wedding Hero - Southern Serenade"
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-end overflow-hidden bg-[#F8F3EA] px-4 pb-[16px] pt-[clamp(290px,45svh,395px)]"
    >
      {/* Top-aligned South Indian bridal watercolor illustration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div className="relative mx-auto aspect-[9/16] w-full origin-top">
          <Image
            src="/images/hero-illustration.jpg"
            alt="Watercolor illustration of South Indian bride and groom feet with brass oil lamp and jasmine flowers"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 480px"
            className="object-cover object-top select-none"
          />
          {/* Subtle lower-parchment blend */}
          <div
            className="absolute inset-x-0 bottom-0 h-20"
            style={{
              background:
                "linear-gradient(to bottom, transparent 0%, #F8F3EA 100%)",
            }}
          />
        </div>
      </div>

      {/* 20 falling edge-framed crimson rose petals */}
      <RosePetals />

      {/* Centered Lower-Half Wedding Typography Stack */}
      <div className="relative z-20 flex w-full max-w-[360px] flex-col items-center text-center">
        {/* 1. Eyebrow */}
        <motion.p
          {...staggerItem(0, isRevealed)}
          className="font-[family-name:var(--font-cinzel)] text-[11px] font-bold tracking-[0.3em] text-[#8B6834] uppercase"
        >
          THE WEDDING OF
        </motion.p>

        {/* 2. Lotus Divider 1 */}
        <motion.div {...staggerItem(1, isRevealed)} className="w-full">
          <LotusDivider widthClass="w-[110px]" />
        </motion.div>

        {/* 3. Groom Name with 110deg Light Sweep */}
        <motion.h1 {...staggerItem(2, isRevealed)} className="mt-0.5">
          <ShimmerCoupleName name="ABHISHEK" />
        </motion.h1>

        {/* 4. Calligraphic Ampersand flanked by hairlines */}
        <motion.div
          {...staggerItem(3, isRevealed)}
          className="my-1 flex items-center justify-center gap-3"
        >
          <span className="h-[0.7px] w-8 bg-[#C5A059]/60" />
          <span className="font-[family-name:var(--font-script)] text-[27px] leading-[0.85] text-[#8B6834]">
            &amp;
          </span>
          <span className="h-[0.7px] w-8 bg-[#C5A059]/60" />
        </motion.div>

        {/* 5. Bride Name with 1.2s staggered Light Sweep */}
        <motion.div {...staggerItem(4, isRevealed)}>
          <ShimmerCoupleName name="ANAYA" delayed />
        </motion.div>

        {/* 6. Subtitle */}
        <motion.p
          {...staggerItem(5, isRevealed)}
          className="mt-1.5 font-[family-name:var(--font-cinzel)] text-[9.5px] font-bold tracking-[0.3em] text-[#8B6834] uppercase"
        >
          ARE GETTING MARRIED
        </motion.p>

        {/* 7. Lotus Divider 2 */}
        <motion.div {...staggerItem(6, isRevealed)} className="w-full">
          <LotusDivider widthClass="w-[100px]" />
        </motion.div>

        {/* 8. Month + 3-Column Date Lockup + Time */}
        <motion.div
          {...staggerItem(7, isRevealed)}
          className="mt-0.5 flex flex-col items-center"
        >
          <p className="font-[family-name:var(--font-cinzel)] text-[10.5px] font-bold tracking-[0.32em] text-[#8B6834] uppercase">
            NOVEMBER
          </p>

          <div className="mt-0.5 flex items-center justify-center gap-3.5">
            <span className="font-[family-name:var(--font-cinzel)] text-[11px] font-bold tracking-[0.2em] text-[#731924] uppercase">
              THU
            </span>
            <span className="h-5 w-[0.8px] bg-[#C5A059]/65" />
            <span className="font-[family-name:var(--font-forum)] text-[34px] font-bold leading-none text-[#731924]">
              26
            </span>
            <span className="h-5 w-[0.8px] bg-[#C5A059]/65" />
            <span className="font-[family-name:var(--font-cinzel)] text-[11px] font-bold tracking-[0.2em] text-[#731924]">
              2026
            </span>
          </div>

          <p className="mt-1 font-[family-name:var(--font-cormorant)] text-[13px] font-semibold tracking-[0.16em] text-[#8B6834] uppercase">
            11:00 AM ONWARDS
          </p>
        </motion.div>

        {/* 9. Location Pin & Venue Lockup */}
        <motion.div
          {...staggerItem(8, isRevealed)}
          className="mt-1.5 flex flex-col items-center"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="#8B6834"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5s2.5 1.12 2.5 2.5S13.38 11.5 12 11.5z" />
          </svg>
          <p className="mt-0.5 font-[family-name:var(--font-forum)] text-[18px] font-semibold tracking-[0.06em] text-[#731924] uppercase">
            SRI NARAYANA VANAM
          </p>
          <p className="font-[family-name:var(--font-cinzel)] text-[10px] font-bold tracking-[0.18em] text-[#8B6834] uppercase">
            HYDERABAD, TELANGANA
          </p>
        </motion.div>

        {/* Bottom Scroll Prompt */}
        <motion.button
          type="button"
          onClick={onScrollNext}
          {...staggerItem(9, isRevealed)}
          className="mt-2.5 flex cursor-pointer flex-col items-center gap-1 outline-none focus-visible:ring-2 focus-visible:ring-[#731924]"
        >
          <span className="font-[family-name:var(--font-cinzel)] text-[9.5px] font-bold tracking-[0.24em] text-[#8B6834]/75 uppercase">
            SCROLL
          </span>
          <motion.svg
            width="12"
            height="7"
            viewBox="0 0 16 10"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            animate={{ y: [0, 3.5, 0] }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            aria-hidden="true"
          >
            <path
              d="M2 2L8 8L14 2"
              stroke="#8B6834"
              strokeOpacity="0.8"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </motion.svg>
        </motion.button>
      </div>
    </section>
  );
}
