import { memo } from 'react';
import { Instagram, Mail, MapPin, Phone } from 'lucide-react';
import { CONTACT_INFO, IMAGES } from '../data/salonData';

export const Footer = memo(function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="theme-surface relative overflow-hidden border-t border-[#E9D4C3]/22 bg-[#20060B] text-[#F7E9E3] dark:bg-[#1A050A]">
      {/* Seamless luxury Indian bridal editorial photograph anchored on the right side */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img
          src={IMAGES.footerBridal}
          alt=""
          width={1280}
          height={720}
          loading="eager"
          fetchPriority="low"
          decoding="async"
          className="h-full w-full object-cover object-[76%_16%] opacity-38 sm:opacity-65 lg:ml-auto lg:w-[86%] lg:object-[right_14%] lg:opacity-100"
        />
        {/* Single combined desktop overlay: top/bottom micro-vignette + controlled left-edge feather into pure wine burgundy */}
        <div
          className="hidden lg:block absolute inset-0"
          style={{
            backgroundImage: [
              'linear-gradient(to bottom, rgba(32,6,11,0.40) 0%, transparent 50%, rgba(24,4,8,0.62) 100%)',
              'linear-gradient(to right, #20060B 0%, #20060B 24%, rgba(32,6,11,0.92) 42%, rgba(32,6,11,0.42) 60%, rgba(32,6,11,0) 76%)',
            ].join(', '),
          }}
        />
        {/* Single combined mobile/tablet veil */}
        <div
          className="absolute inset-0 lg:hidden"
          style={{
            backgroundImage: [
              'linear-gradient(to bottom, rgba(32,6,11,0.40) 0%, transparent 50%, rgba(24,4,8,0.62) 100%)',
              'linear-gradient(to bottom, rgba(32,6,11,0.88) 0%, rgba(32,6,11,0.74) 50%, rgba(25,5,9,0.92) 100%)',
            ].join(', '),
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 pb-10 pt-16 sm:px-8 lg:px-12 lg:pt-20">
        {/* Keep footer copy left-to-centre on desktop so the Indian bride remains unobstructed on the right */}
        <div className="grid grid-cols-1 gap-10 pb-14 md:grid-cols-12 lg:max-w-[66%] lg:gap-8">
          <div className="md:col-span-4">
            <a
              href="#home"
              className="inline-flex flex-col"
              aria-label={`${CONTACT_INFO.brandName} ${CONTACT_INFO.brandSubtitle}`}
            >
              <span className="font-serif-brand text-3xl font-semibold tracking-[0.18em] text-[#FBF2EE] sm:text-[2.15rem]">
                {CONTACT_INFO.brandName}
              </span>
              <span className="font-serif-brand mt-0.5 text-[15px] italic tracking-[0.06em] text-[#EBC4C5]">
                {CONTACT_INFO.brandSubtitle}
              </span>
            </a>
            <p className="mt-4 max-w-xs text-[13.5px] leading-relaxed text-[#E9D4C3]/88">
              Where beauty, artistry and confidence come together. Discover thoughtfully curated hair, bridal makeup, skincare and beauty experiences.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E5A0AE]">
              Explore
            </p>
            <ul className="mt-4 space-y-2.5 text-[13.5px] text-[#F7E9E3]/88">
              <li><a href="#home" className="transition-colors hover:text-[#E5A0AE]">Home</a></li>
              <li><a href="#services" className="transition-colors hover:text-[#E5A0AE]">Services</a></li>
              <li><a href="#about" className="transition-colors hover:text-[#E5A0AE]">About</a></li>
              <li><a href="#transformations" className="transition-colors hover:text-[#E5A0AE]">Before &amp; After</a></li>
              <li><a href="#looks" className="transition-colors hover:text-[#E5A0AE]">The Looks</a></li>
              <li><a href="#booking" className="transition-colors hover:text-[#E5A0AE]">Book Now</a></li>
            </ul>
          </div>

          <div className="md:col-span-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E5A0AE]">
              Contact
            </p>
            <ul className="mt-4 space-y-3 text-[13.5px] text-[#F7E9E3]/88">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#D9919E]" />
                <span>{CONTACT_INFO.phonePlaceholder}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#D9919E]" />
                <span className="whitespace-nowrap">{CONTACT_INFO.emailPlaceholder}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D9919E]" />
                <span>{CONTACT_INFO.addressPlaceholder}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom strip aligned to left negative space on desktop so the bride stays unobstructed */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-[#E9D4C3]/22 pt-6 text-[12px] text-[#E9D4C3]/85 sm:flex-row sm:items-center lg:max-w-[66%]">
          <p className="tabular-nums">
            © {currentYear} {CONTACT_INFO.brandName} {CONTACT_INFO.brandSubtitle}. All Rights Reserved.
          </p>

          <div className="flex shrink-0 items-center gap-3">
            <span className="whitespace-nowrap text-[11px] tracking-[0.14em] text-[#EBC4C5]">FOLLOW US</span>
            <a
              href="#looks"
              aria-label="Instagram portfolio preview"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E9D4C3]/35 text-[#F7E9E3] transition-colors hover:border-[#E5A0AE] hover:bg-[#D9919E] hover:text-[#20060B]"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href="#booking"
              aria-label="Email booking section"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E9D4C3]/35 text-[#F7E9E3] transition-colors hover:border-[#E5A0AE] hover:bg-[#D9919E] hover:text-[#20060B]"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
});
