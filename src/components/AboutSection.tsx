import { memo } from 'react';
import { ArrowRight } from 'lucide-react';
import { ABOUT_IMAGES, CONTACT_INFO } from '../data/salonData';

export const AboutSection = memo(function AboutSection() {
  return (
    <section
      id="about"
      className="theme-surface relative overflow-hidden bg-[#EBC4C5] py-20 dark:bg-[#2A1D1A] md:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Paired Indian beauty studio & spa editorial photography */}
          <div className="relative lg:col-span-6">
            <div className="relative mx-auto max-w-xl lg:mx-0">
              <div className="overflow-hidden rounded-[26px] border-4 border-[#F7E9E3] bg-[#E9D4C3] shadow-[0_22px_52px_rgba(48,32,29,0.16)] dark:border-[#E9D4C3]/25 dark:bg-[#1B1210]">
                <img
                  src={ABOUT_IMAGES.main.src}
                  alt={ABOUT_IMAGES.main.alt}
                  width={768}
                  height={1028}
                  loading="eager"
                  fetchPriority="low"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="aspect-[4/5] w-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>
              <div className="relative -mt-20 ml-auto w-[56%] overflow-hidden rounded-[22px] border-[6px] border-[#F7E9E3] bg-[#E9D4C3] shadow-[0_20px_44px_rgba(48,32,29,0.2)] dark:border-[#1B1210] sm:-mt-28 sm:w-[52%] lg:-right-8">
                <img
                  src={ABOUT_IMAGES.spa.src}
                  alt={ABOUT_IMAGES.spa.alt}
                  width={768}
                  height={1028}
                  loading="eager"
                  fetchPriority="low"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="aspect-[4/5] w-full object-cover object-center"
                />
              </div>
            </div>
          </div>

          {/* Editorial copy column */}
          <div className="lg:col-span-6 lg:pl-6">
            <p className="mb-3 inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] text-[#30201D] dark:text-[#D9919E]">
              <span>ABOUT {CONTACT_INFO.brandName}</span>
              <span className="text-[#C87986] dark:text-[#D9919E]" aria-hidden="true">✦</span>
            </p>

            <h2 className="font-display text-[clamp(2.4rem,4.6vw,4.15rem)] font-bold uppercase leading-[0.94] tracking-[-0.01em] text-[#30201D] dark:text-[#F7E9E3]">
              BEAUTY IS PERSONAL.
              <span className="block text-[#F7E9E3] [text-shadow:0_1px_1px_rgba(48,32,29,0.3)] dark:text-[#D9919E] dark:[text-shadow:none]">
                SO IS OUR ART.
              </span>
            </h2>

            <p className="mt-6 max-w-xl text-[15.5px] leading-[1.75] text-[#30201D] dark:text-[#E9D4C3]/90">
              {CONTACT_INFO.brandName} {CONTACT_INFO.brandSubtitle} is conceived as a calm, contemporary studio where thoughtful hair styling, luminous makeup, gentle skincare, and detailed brow, lash, and nail artistry come together around your individuality.
            </p>

            <p className="mt-4 max-w-xl text-[14.5px] leading-[1.75] text-[#47332F] dark:text-[#E9D4C3]/75">
              This showcase uses editable placeholder studio copy — swap in your salon&apos;s own story, artist introductions, and neighborhood details whenever you are ready to launch.
            </p>

            <div className="theme-surface mt-9 grid grid-cols-1 gap-5 rounded-[22px] bg-[#F7E9E3] p-6 shadow-[0_12px_30px_rgba(48,32,29,0.08)] dark:border dark:border-[#E9D4C3]/15 dark:bg-[#1E1513] sm:grid-cols-3">
              <div>
                <p className="font-display text-lg font-bold uppercase tracking-wide text-[#30201D] dark:text-[#F7E9E3]">
                  Tailored Care
                </p>
                <p className="mt-1.5 text-[13px] leading-relaxed text-[#5C4641] dark:text-[#E9D4C3]/78">
                  Consultations shaped around your natural hair texture, skin tone, and occasion.
                </p>
              </div>
              <div>
                <p className="font-display text-lg font-bold uppercase tracking-wide text-[#30201D] dark:text-[#F7E9E3]">
                  Refined Finish
                </p>
                <p className="mt-1.5 text-[13px] leading-relaxed text-[#5C4641] dark:text-[#E9D4C3]/78">
                  Balanced colour, soft blending, and modern silhouettes made for natural wear.
                </p>
              </div>
              <div>
                <p className="font-display text-lg font-bold uppercase tracking-wide text-[#30201D] dark:text-[#F7E9E3]">
                  Calm Space
                </p>
                <p className="mt-1.5 text-[13px] leading-relaxed text-[#5C4641] dark:text-[#E9D4C3]/78">
                  Unhurried appointment pacing across hair, bridal prep, spa, and finishing details.
                </p>
              </div>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a href="#booking" className="btn-primary-brand group">
                <span>PLAN YOUR VISIT</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <span className="font-serif-brand text-base italic text-[#30201D] dark:text-[#E9D4C3]/85">
                {CONTACT_INFO.addressPlaceholder}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});
