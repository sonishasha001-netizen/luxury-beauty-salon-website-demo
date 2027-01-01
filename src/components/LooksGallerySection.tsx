import { memo, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { CategoryId, CONTACT_INFO, LOOKS_GALLERY, LookItem } from '../data/salonData';
import { ServiceArtThumb } from './ServiceArtThumb';

const FILTER_OPTIONS: { id: CategoryId | 'all'; label: string }[] = [
  { id: 'all', label: 'All Looks' },
  { id: 'hair', label: 'Hair' },
  { id: 'makeup', label: 'Makeup' },
  { id: 'skin', label: 'Skin & Spa' },
  { id: 'brows-nails', label: 'Brows & Nails' },
];

export const LooksGallerySection = memo(function LooksGallerySection() {
  const [filter, setFilter] = useState<CategoryId | 'all'>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredLooks: LookItem[] =
    filter === 'all'
      ? LOOKS_GALLERY
      : LOOKS_GALLERY.filter((item) => item.category === filter);

  const activeLook = lightboxIndex !== null ? filteredLooks[lightboxIndex] : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((idx) =>
          idx === null ? null : (idx + 1) % filteredLooks.length,
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((idx) =>
          idx === null ? null : (idx - 1 + filteredLooks.length) % filteredLooks.length,
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [lightboxIndex, filteredLooks.length]);

  const handleFilterChange = (next: CategoryId | 'all') => {
    setFilter(next);
    setLightboxIndex(null);
  };

  return (
    <section
      id="looks"
      className="theme-surface relative bg-[#F7E9E3] py-20 dark:bg-[#241916] md:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="mb-3 inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] text-[#C87986] dark:text-[#D9919E]">
              <span>PORTFOLIO</span>
              <span aria-hidden="true">✦</span>
            </p>
            <h2 className="font-display text-[clamp(2.5rem,5vw,4.35rem)] font-bold uppercase leading-[0.93] tracking-[-0.01em] text-[#30201D] dark:text-[#F7E9E3]">
              THE <span className="text-[#C87986] dark:text-[#D9919E]">LOOKS</span>
            </h2>
            <p className="mt-2.5 text-[15px] text-[#5C4641] dark:text-[#E9D4C3]/82">
              Fresh looks. Beautiful details. Endless inspiration — {CONTACT_INFO.instagramHandle}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter gallery looks"
            className="flex flex-wrap items-center gap-2"
          >
            {FILTER_OPTIONS.map((opt) => {
              const selected = filter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => handleFilterChange(opt.id)}
                  className={`min-h-[42px] shrink-0 whitespace-nowrap rounded-full px-5 py-2 text-[12px] font-semibold tracking-[0.08em] transition-colors ${
                    selected
                      ? 'bg-[#30201D] text-[#F7E9E3] shadow-[0_8px_18px_rgba(48,32,29,0.2)] dark:bg-[#D9919E] dark:text-[#1B1210]'
                      : 'bg-[#EBC4C5]/70 text-[#30201D] hover:bg-[#C87986] hover:text-white dark:bg-[#31221E] dark:text-[#E9D4C3] dark:hover:bg-[#E9D4C3] dark:hover:text-[#1B1210]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric editorial grid featuring 10 unique salon looks */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-12 md:gap-5">
          {filteredLooks.map((look, index) => (
            <button
              key={look.id}
              type="button"
              onClick={() => setLightboxIndex(index)}
              className={`group relative flex h-full w-full overflow-hidden rounded-[22px] border border-[#30201D]/10 bg-[#30201D] text-left shadow-[0_14px_32px_rgba(48,32,29,0.14)] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 dark:border-[#E9D4C3]/14 dark:shadow-[0_16px_38px_rgba(0,0,0,0.42)] ${
                filter === 'all' ? look.layoutClass : 'md:col-span-4'
              }`}
            >
              <div
                className={`relative w-full ${
                  filter === 'all'
                    ? `${look.aspectClass} md:aspect-auto md:h-full md:min-h-[290px]`
                    : 'aspect-[4/3]'
                } min-h-[250px]`}
              >
                <div className="absolute inset-0">
                  <ServiceArtThumb
                    media={look.media}
                    lazy={false}
                    lowPriority
                    className="h-full w-full"
                    imgClassName="group-hover:scale-105"
                  />
                </div>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#241614]/88 via-[#241614]/18 to-transparent transition-opacity duration-300 group-hover:from-[#241614]/94" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5 text-white">
                  <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#EBC4C5]">
                    {look.categoryLabel}
                    {look.highlight ? ` · ${look.highlight}` : ''}
                  </p>
                  <p className="font-display mt-1 text-xl font-bold uppercase tracking-wide">
                    {look.title}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Theme-aware Full-Screen Editorial Lightbox */}
      {activeLook && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLook.title}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#140D0B]/94 p-4 sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="theme-surface panel-enter relative flex w-full max-w-4xl flex-col overflow-hidden rounded-[24px] bg-[#F7E9E3] shadow-2xl dark:border dark:border-[#E9D4C3]/20 dark:bg-[#241916] md:flex-row"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close look preview"
              className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-[#30201D] text-[#F7E9E3] transition-colors hover:bg-[#C87986] hover:text-white dark:bg-[#D9919E] dark:text-[#1B1210] dark:hover:bg-[#E9D4C3]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative aspect-[4/3] w-full bg-[#E9D4C3] dark:bg-[#1B1210] md:aspect-auto md:min-h-[480px] md:w-3/5">
              <ServiceArtThumb
                media={activeLook.media}
                lazy={false}
                priority
                className="h-full w-full"
              />
            </div>

            <div className="flex flex-col justify-between p-7 md:w-2/5 md:p-9">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C87986] dark:text-[#D9919E]">
                  {activeLook.categoryLabel}
                </p>
                <h3 className="font-display mt-2 text-3xl font-bold uppercase leading-none text-[#30201D] dark:text-[#F7E9E3]">
                  {activeLook.title}
                </h3>
                <p className="mt-4 text-[14.5px] leading-relaxed text-[#5C4641] dark:text-[#E9D4C3]/82">
                  {activeLook.caption}
                </p>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-[#B8A39A]/50 pt-5 dark:border-[#E9D4C3]/15">
                <span className="tabular-nums text-[12px] font-semibold tracking-[0.14em] text-[#5C4641] dark:text-[#E9D4C3]/75">
                  {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                  {String(filteredLooks.length).padStart(2, '0')}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous look"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredLooks.length) %
                          filteredLooks.length,
                      )
                    }
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-[#30201D]/20 bg-[#EBC4C5]/60 text-[#30201D] transition-colors hover:bg-[#30201D] hover:text-[#F7E9E3] dark:border-[#E9D4C3]/25 dark:bg-[#1B1210] dark:text-[#E9D4C3] dark:hover:bg-[#D9919E] dark:hover:text-[#1B1210]"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next look"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % filteredLooks.length)
                    }
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-[#30201D]/20 bg-[#EBC4C5]/60 text-[#30201D] transition-colors hover:bg-[#30201D] hover:text-[#F7E9E3] dark:border-[#E9D4C3]/25 dark:bg-[#1B1210] dark:text-[#E9D4C3] dark:hover:bg-[#D9919E] dark:hover:text-[#1B1210]"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
});
