import { memo } from 'react';
import { ArrowRight } from 'lucide-react';
import { CONTACT_INFO, IMAGES } from '../data/salonData';

export const HeroSection = memo(function HeroSection() {
  return (
    <section
      id="home"
      className="theme-surface relative flex w-full flex-col overflow-hidden bg-[#E5DCD4] dark:bg-[#1B1210] lg:min-h-[700px] lg:flex-row lg:items-center xl:min-h-[780px]"
    >
      {/* Seamless hero photograph container: flows above text on mobile with soft fade, full-bleed background on desktop */}
      <div className="relative h-[50svh] min-h-[340px] w-full shrink-0 sm:h-[58svh] lg:absolute lg:inset-0 lg:h-full lg:w-full">
        <img
          src={IMAGES.hero}
          alt="Editorial portrait of a beauty model with voluminous glossy dark wavy hair blending seamlessly into the soft studio background"
          width={1376}
          height={768}
          loading="eager"
          fetchPriority="high"
          decoding="sync"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-[64%_16%] opacity-100 lg:object-[center_14%]"
        />

        {/* Mobile bottom seamless feather into hero background — keeps entire face, eyes & hair 100% clear */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#E5DCD4] via-[#E5DCD4]/55 to-transparent dark:from-[#1B1210] dark:via-[#1B1210]/55 lg:hidden"
        />

        {/* Mobile left soft Night Mode feather so hair fades smoothly on narrow dark screens */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 hidden w-[26%] bg-gradient-to-r from-[#1B1210]/85 via-[#1B1210]/30 to-transparent dark:block lg:hidden"
        />

        {/* Mobile Night Mode top edge veil behind transparent header links */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 hidden h-20 dark:block lg:hidden"
          style={{
            background:
              'linear-gradient(to bottom, rgba(27,18,16,0.68) 0%, rgba(27,18,16,0.22) 56%, transparent 100%)',
          }}
        />

        {/* Desktop Day Mode: combined left feather, top veil, and bottom seam in one layer (identical pixels) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden lg:block dark:hidden"
          style={{
            backgroundImage: [
              'linear-gradient(to top, rgba(247,233,227,0.55) 0%, transparent 100%)',
              'linear-gradient(to bottom, rgba(229,220,212,0.76) 0%, rgba(229,220,212,0.28) 55%, transparent 100%)',
              'linear-gradient(to right, rgba(229,220,212,0.72) 0%, rgba(229,220,212,0.36) 24%, rgba(229,220,212,0.06) 35%, transparent 42%)',
            ].join(', '),
            backgroundSize: '100% 48px, 100% 80px, 100% 100%',
            backgroundPosition: 'bottom, top, center',
            backgroundRepeat: 'no-repeat',
          }}
        />

        {/* Desktop Night Mode: combined left blend, right edge blend, top veil, and bottom seam in one layer (identical pixels) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden dark:lg:block"
          style={{
            backgroundImage: [
              'linear-gradient(to top, rgba(33,23,21,0.60) 0%, transparent 100%)',
              'linear-gradient(to bottom, rgba(27,18,16,0.68) 0%, rgba(27,18,16,0.22) 56%, transparent 100%)',
              'linear-gradient(to left, rgba(27,18,16,0.74) 0%, rgba(27,18,16,0.28) 46%, transparent 100%)',
              'linear-gradient(to right, #1B1210 0%, #1B1210 18%, rgba(27,18,16,0.88) 25%, rgba(27,18,16,0.42) 33%, rgba(27,18,16,0.08) 39%, transparent 45%)',
            ].join(', '),
            backgroundSize: '100% 48px, 100% 80px, 14% 100%, 100% 100%',
            backgroundPosition: 'bottom, top, right, center',
            backgroundRepeat: 'no-repeat',
          }}
        />
      </div>

      {/* Foreground editorial content — positioned cleanly below portrait on mobile, over open left side on desktop */}
      <div className="relative z-10 mx-auto -mt-8 flex w-full max-w-[1380px] flex-col justify-center px-5 pb-12 sm:-mt-10 sm:px-8 md:pb-16 lg:mt-0 lg:px-12 lg:py-24">
        <div className="max-w-md lg:max-w-[460px] xl:max-w-[500px]">
          <p className="mb-3 flex items-center gap-2 text-[11px] font-semibold tracking-[0.22em] text-[#5C4641] dark:text-[#E9D4C3]">
            <span>WELCOME TO {CONTACT_INFO.brandName}</span>
            <span className="text-[#C87986] dark:text-[#D9919E]" aria-hidden="true">✦</span>
          </p>

          <h1 className="font-display text-[clamp(3.2rem,7.2vw,6.2rem)] font-bold uppercase leading-[0.88] tracking-[-0.015em] text-[#30201D] dark:text-[#F7E9E3]">
            <span className="block">YOUR BEAUTY.</span>
            <span className="block text-[#C87986] dark:text-[#D9919E]">YOUR MOMENT.</span>
          </h1>

          <p className="mt-5 text-[12.5px] font-semibold tracking-[0.2em] text-[#30201D] dark:text-[#E9D4C3] sm:text-[13px]">
            BEAUTY. STYLE. CONFIDENCE.
          </p>

          <p className="mt-3 max-w-md text-[15.5px] leading-relaxed text-[#4E3B37] dark:text-[#E9D4C3]/90">
            Discover your signature look with expert beauty, hair and makeup experiences designed around you.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5 sm:gap-4">
            <a href="#booking" className="btn-primary-brand group">
              <span>BOOK YOUR LOOK</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
            <a href="#services" className="btn-soft-secondary">
              <span>EXPLORE SERVICES</span>
            </a>
          </div>
        </div>
      </div>

      {/* Original static circular editorial badge tucked cleanly in the bottom-right corner */}
      <a
        href="#looks"
        aria-label="Explore trending new looks this season"
        className="group absolute bottom-6 right-6 z-10 hidden h-28 w-28 items-center justify-center rounded-full bg-[#30201D] text-[#F7E9E3] shadow-[0_14px_32px_rgba(48,32,29,0.28)] transition-transform duration-300 hover:scale-105 dark:border dark:border-[#E9D4C3]/35 dark:bg-[#1B1210] lg:bottom-8 lg:right-10 lg:flex xl:h-32 xl:w-32"
      >
        <svg viewBox="0 0 140 140" className="h-full w-full p-2" aria-hidden="true">
          <defs>
            <path
              id="artiHeroBadgeArc"
              d="M 70, 70 m -48, 0 a 48,48 0 1,1 96,0 a 48,48 0 1,1 -96,0"
            />
          </defs>
          <text
            fill="#E9D4C3"
            fontSize="10.2"
            fontWeight="600"
            letterSpacing="2.4"
            className="uppercase"
          >
            <textPath href="#artiHeroBadgeArc" startOffset="2%">
              TRENDING ✦ THIS SEASON ✦
            </textPath>
          </text>
        </svg>
        <div className="pointer-events-none absolute flex h-[58px] w-[58px] flex-col items-center justify-center rounded-full bg-[#EBC4C5] text-center leading-tight text-[#30201D] dark:bg-[#D9919E] dark:text-[#1B1210] xl:h-[64px] xl:w-[64px]">
          <span className="font-display text-[12px] font-bold tracking-wider">NEW</span>
          <span className="font-display text-[12px] font-bold tracking-wider">LOOKS</span>
        </div>
      </a>
    </section>
  );
});
