import { useRef } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  ALL_SERVICES,
  CategoryId,
  SERVICE_CATEGORIES,
} from '../data/salonData';
import { ServiceArtThumb } from './ServiceArtThumb';

interface ServicesSectionProps {
  activeCategory: CategoryId | null;
  onSelectCategory: (cat: CategoryId | null) => void;
  onBookService: (serviceName: string) => void;
}

export function ServicesSection({
  activeCategory,
  onSelectCategory,
  onBookService,
}: ServicesSectionProps) {
  const sectionTopRef = useRef<HTMLDivElement | null>(null);

  const selectedCategoryMeta =
    activeCategory === null
      ? null
      : SERVICE_CATEGORIES.find((c) => c.id === activeCategory) ?? null;

  const handleOpenCategory = (catId: CategoryId) => {
    onSelectCategory(catId);
    requestAnimationFrame(() => {
      const top = sectionTopRef.current?.getBoundingClientRect().top ?? 0;
      if (top < 60 || top > window.innerHeight * 0.5) {
        sectionTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  const handleBackToCategories = () => {
    onSelectCategory(null);
    requestAnimationFrame(() => {
      sectionTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  return (
    <section
      id="services"
      ref={sectionTopRef}
      className="theme-surface relative scroll-mt-20 bg-[#F7E9E3] py-20 dark:bg-[#211715] md:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-3 inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] text-[#C87986] dark:text-[#D9919E]">
              <span>OUR SERVICES</span>
              <span aria-hidden="true">✦</span>
            </p>
            <h2 className="font-display text-[clamp(2.5rem,5vw,4.35rem)] font-bold uppercase leading-[0.93] tracking-[-0.01em] text-[#30201D] dark:text-[#F7E9E3]">
              THE ART OF <span className="text-[#C87986] dark:text-[#D9919E]">YOUR LOOK.</span>
            </h2>
          </div>

          <p className="max-w-md text-[15px] leading-relaxed text-[#5C4641] dark:text-[#E9D4C3]/82">
            {selectedCategoryMeta
              ? `Exploring ${selectedCategoryMeta.services.length} curated ${selectedCategoryMeta.shortTitle.toLowerCase()} treatments.`
              : `Choose a category below to explore all ${ALL_SERVICES.length} hair, makeup, spa, brow, lash, and nail services.`}
          </p>
        </div>

        {/* INITIAL STATE: Strictly only the four main photographic category cards */}
        {!selectedCategoryMeta && (
          <div className="panel-enter mt-11 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-13 lg:grid-cols-4 lg:gap-6">
            {SERVICE_CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => handleOpenCategory(category.id)}
                className="group relative flex aspect-[3/4] w-full flex-col justify-end overflow-hidden rounded-[24px] bg-[#30201D] text-left shadow-[0_18px_38px_rgba(48,32,29,0.16)] ring-1 ring-[#30201D]/10 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 dark:ring-[#E9D4C3]/15 dark:shadow-[0_20px_42px_rgba(0,0,0,0.4)]"
              >
                <img
                  src={category.cardImage}
                  alt={category.cardAlt}
                  width={768}
                  height={1028}
                  loading="eager"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  style={{ objectPosition: category.cardPosition }}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#241614]/94 via-[#241614]/38 to-transparent" />

                <div className="relative z-10 flex w-full flex-col gap-3 p-6">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#EBC4C5]">
                      {category.services.length} services
                    </p>
                    <h3 className="font-display mt-1 text-[32px] font-bold uppercase leading-[0.94] tracking-wide text-white xl:text-[36px]">
                      {category.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-[13.5px] leading-snug text-[#F7E9E3]/90">
                      {category.description}
                    </p>
                  </div>

                  <div className="mt-1 flex items-center justify-between pt-2">
                    <span className="inline-flex items-center gap-2 rounded-full bg-[#C87986] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-white transition-colors duration-200 group-hover:bg-[#EBC4C5] group-hover:text-[#30201D]">
                      Explore Services
                    </span>
                    <span
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EBC4C5] text-[#30201D] transition-colors duration-200 group-hover:bg-[#C87986] group-hover:text-white"
                      aria-hidden="true"
                    >
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* SELECTED CATEGORY STATE: Only that category's services */}
        {selectedCategoryMeta && (
          <div
            key={selectedCategoryMeta.id}
            className="theme-surface panel-enter mt-10 rounded-[28px] border border-[#B8A39A]/45 bg-[#EBC4C5] p-5 shadow-[0_22px_50px_rgba(48,32,29,0.1)] dark:border-[#E9D4C3]/15 dark:bg-[#2B1E1B] sm:p-8 lg:p-10"
          >
            <div className="flex flex-col gap-5 border-b border-[#30201D]/15 pb-7 dark:border-[#E9D4C3]/15 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={handleBackToCategories}
                  className="btn-primary-brand group !min-h-[44px] !px-5 !py-2.5 !text-[11px]"
                >
                  <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
                  <span>Back to Categories</span>
                </button>

                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5C4641] dark:text-[#D9919E]">
                    {selectedCategoryMeta.eyebrow}
                  </p>
                  <h3 className="font-display text-3xl font-bold uppercase leading-none text-[#30201D] dark:text-[#F7E9E3] sm:text-4xl">
                    {selectedCategoryMeta.title}
                  </h3>
                </div>
              </div>

              <div
                role="tablist"
                aria-label="Switch service category"
                className="flex flex-wrap items-center gap-2"
              >
                {SERVICE_CATEGORIES.map((cat) => {
                  const isCurrent = cat.id === selectedCategoryMeta.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={isCurrent}
                      onClick={() => handleOpenCategory(cat.id)}
                      className={`min-h-[38px] shrink-0 whitespace-nowrap rounded-full px-4 py-1.5 text-[11.5px] font-semibold tracking-[0.08em] transition-colors ${
                        isCurrent
                          ? 'bg-[#30201D] text-[#F7E9E3] dark:bg-[#D9919E] dark:text-[#1B1210]'
                          : 'bg-[#F7E9E3] text-[#30201D] hover:bg-[#C87986] hover:text-white dark:bg-[#1E1412] dark:text-[#E9D4C3] dark:hover:bg-[#E9D4C3] dark:hover:text-[#1B1210]'
                      }`}
                    >
                      {cat.shortTitle}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {selectedCategoryMeta.services.map((service) => (
                <article
                  key={service.id}
                  className="theme-surface group flex h-full flex-col overflow-hidden rounded-[20px] border border-[#30201D]/10 bg-[#F7E9E3] shadow-[0_8px_24px_rgba(48,32,29,0.08)] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 dark:border-[#E9D4C3]/12 dark:bg-[#1E1513]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E9D4C3] dark:bg-[#30201D]">
                    <ServiceArtThumb
                      media={service.media}
                      motif={service.motif}
                      className="h-full w-full"
                      imgClassName="group-hover:scale-105"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <h4 className="font-display text-[22px] font-bold uppercase tracking-[0.02em] text-[#30201D] dark:text-[#F7E9E3]">
                        {service.name}
                      </h4>
                      <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#5C4641] dark:text-[#E9D4C3]/80">
                        {service.shortDescription}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-[#B8A39A]/45 pt-3.5 dark:border-[#E9D4C3]/15">
                      <span className="tabular-nums text-[12px] font-medium text-[#5C4641] dark:text-[#E9D4C3]/75">
                        {service.duration}
                      </span>
                      <button
                        type="button"
                        onClick={() => onBookService(service.name)}
                        className="inline-flex min-h-[36px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#C87986] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#30201D] dark:bg-[#D9919E] dark:text-[#1B1210] dark:hover:bg-[#E9D4C3]"
                      >
                        <span>Book</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-9 flex justify-center border-t border-[#30201D]/12 pt-7 dark:border-[#E9D4C3]/15">
              <button
                type="button"
                onClick={handleBackToCategories}
                className="btn-primary-brand group"
              >
                <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
                <span>Back to All Four Categories</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
