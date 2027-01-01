import React, { memo, useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, MoveHorizontal } from 'lucide-react';
import { TRANSFORMATION_CASES } from '../data/salonData';

export const BeforeAfterSection = memo(function BeforeAfterSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [splitPercent, setSplitPercent] = useState(50);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const isDraggingRef = useRef(false);
  const rectRef = useRef<DOMRect | null>(null);
  const rafRef = useRef<number | null>(null);
  const pendingClientXRef = useRef<number | null>(null);

  const current = TRANSFORMATION_CASES[activeIndex];

  const applySplitFromClientX = useCallback((clientX: number) => {
    const rect = rectRef.current ?? frameRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setSplitPercent(Math.max(4, Math.min(96, raw)));
  }, []);

  const scheduleUpdate = useCallback(
    (clientX: number) => {
      pendingClientXRef.current = clientX;
      if (rafRef.current !== null) return;
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = null;
        if (pendingClientXRef.current !== null) {
          applySplitFromClientX(pendingClientXRef.current);
          pendingClientXRef.current = null;
        }
      });
    },
    [applySplitFromClientX],
  );

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    rectRef.current = frameRef.current?.getBoundingClientRect() ?? null;
    e.currentTarget.setPointerCapture(e.pointerId);
    applySplitFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    scheduleUpdate(e.clientX);
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
    rectRef.current = null;
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (pendingClientXRef.current !== null) {
      applySplitFromClientX(pendingClientXRef.current);
      pendingClientXRef.current = null;
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSplitPercent((p) => Math.max(4, p - 4));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSplitPercent((p) => Math.min(96, p + 4));
    }
  };

  const handleSelectSlide = (idx: number) => {
    setActiveIndex(idx);
    setSplitPercent(50);
  };

  return (
    <section
      id="transformations"
      className="theme-surface relative bg-[#DCC9BF] py-20 dark:bg-[#1E1513] md:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="mb-3 inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] text-[#30201D] dark:text-[#D9919E]">
              <span>TRANSFORMATIONS</span>
              <span className="text-[#C87986] dark:text-[#D9919E]" aria-hidden="true">✦</span>
            </p>
            <h2 className="font-display text-[clamp(2.5rem,4.6vw,4rem)] font-bold uppercase leading-[0.92] tracking-[-0.01em] text-[#30201D] dark:text-[#F7E9E3]">
              BEFORE &amp;{' '}
              <span className="text-[#F7E9E3] [text-shadow:0_1px_1px_rgba(48,32,29,0.4)] dark:text-[#D9919E] dark:[text-shadow:none]">
                AFTER
              </span>
            </h2>
            <p className="mt-4 text-[17px] font-medium leading-snug text-[#30201D] dark:text-[#E9D4C3]">
              Real transformations. Real confidence.
            </p>
            <p className="mt-3 max-w-sm text-[14px] leading-relaxed text-[#42302C] dark:text-[#E9D4C3]/78">
              {current.subtitle}
            </p>

            <p className="mt-4 text-[12px] font-semibold tracking-wide text-[#30201D] dark:text-[#D9919E]">
              {current.serviceTags}
            </p>
            <p className="mt-1 text-[11.5px] italic text-[#42302C]/85 dark:text-[#E9D4C3]/65">
              * Illustrative demo imagery — replace with salon client photography.
            </p>

            <div className="mt-8">
              <a href="#looks" className="btn-primary-brand group">
                <span>SEE MORE LOOKS</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="theme-surface rounded-[26px] border border-[#30201D]/12 bg-[#F7E9E3] p-3.5 shadow-[0_24px_54px_rgba(48,32,29,0.18)] dark:border-[#E9D4C3]/15 dark:bg-[#2C1F1C] dark:shadow-[0_24px_58px_rgba(0,0,0,0.45)] sm:p-5">
              <div
                ref={frameRef}
                role="slider"
                tabIndex={0}
                aria-label="Drag to compare before and after look"
                aria-valuemin={4}
                aria-valuemax={96}
                aria-valuenow={Math.round(splitPercent)}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                onKeyDown={handleKeyDown}
                className="relative aspect-[4/3] w-full cursor-ew-resize select-none overflow-hidden rounded-[18px] bg-[#E9D4C3] touch-none dark:bg-[#1B1210] sm:aspect-[16/10]"
              >
                {current.mode === 'split-diptych' ? (
                  <>
                    <div className="absolute inset-0 overflow-hidden">
                      <img
                        src={current.image}
                        alt={`${current.title} — after`}
                        width={1280}
                        height={714}
                        draggable={false}
                        loading="eager"
                        fetchPriority="low"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        style={{
                          width: '200%',
                          maxWidth: 'none',
                          right: '0%',
                        }}
                        className="absolute inset-y-0 h-full object-cover object-top"
                      />
                    </div>
                    <div
                      className="absolute inset-0 overflow-hidden"
                      style={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
                    >
                      <img
                        src={current.image}
                        alt={`${current.title} — before`}
                        width={1280}
                        height={714}
                        draggable={false}
                        loading="eager"
                        fetchPriority="low"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        style={{
                          width: '200%',
                          maxWidth: 'none',
                          left: '0%',
                        }}
                        className="absolute inset-y-0 h-full object-cover object-top"
                      />
                    </div>
                  </>
                ) : (
                  <>
                    <img
                      src={current.image}
                      alt={`${current.title} — styled`}
                      width={1280}
                      height={714}
                      draggable={false}
                      loading="eager"
                      fetchPriority="low"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      style={{
                        objectPosition: current.objectPosition ?? 'center',
                        filter: current.afterFilter,
                      }}
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                    <div
                      className="absolute inset-0 overflow-hidden"
                      style={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
                    >
                      <img
                        src={current.image}
                        alt={`${current.title} — before`}
                        width={1280}
                        height={714}
                        draggable={false}
                        loading="eager"
                        fetchPriority="low"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        style={{
                          objectPosition: current.objectPosition ?? 'center',
                          filter: current.beforeFilter,
                        }}
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                    </div>
                  </>
                )}

                <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-[#30201D]/90 px-3.5 py-1 text-[10.5px] font-semibold tracking-[0.14em] text-[#F7E9E3] shadow-sm">
                  {current.beforeLabel}
                </span>
                <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-[#C87986] px-3.5 py-1 text-[10.5px] font-semibold tracking-[0.14em] text-white shadow-sm">
                  {current.afterLabel}
                </span>

                <div
                  className="pointer-events-none absolute inset-y-0 z-10 w-[2.5px] -translate-x-1/2 bg-white shadow-[0_0_10px_rgba(48,32,29,0.3)]"
                  style={{ left: `${splitPercent}%` }}
                >
                  <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#30201D] text-[#F7E9E3] shadow-[0_8px_22px_rgba(48,32,29,0.32)] ring-2 ring-[#EBC4C5]">
                    <MoveHorizontal className="h-4 w-4" />
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between px-1">
                <div className="flex items-center gap-3">
                  <span className="tabular-nums text-[12px] font-bold tracking-[0.14em] text-[#30201D] dark:text-[#F7E9E3]">
                    0{activeIndex + 1}
                  </span>
                  <span className="h-[1.5px] w-8 bg-[#30201D]/45 dark:bg-[#E9D4C3]/40" aria-hidden="true" />
                  <span className="tabular-nums text-[12px] font-medium tracking-[0.14em] text-[#5C4641] dark:text-[#E9D4C3]/70">
                    0{TRANSFORMATION_CASES.length}
                  </span>
                  <span className="hidden text-[12.5px] font-semibold text-[#30201D] dark:text-[#E9D4C3] sm:inline">
                    · {current.title}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous transformation"
                    onClick={() =>
                      handleSelectSlide(
                        (activeIndex - 1 + TRANSFORMATION_CASES.length) %
                          TRANSFORMATION_CASES.length,
                      )
                    }
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#30201D]/20 bg-[#EBC4C5]/60 text-[#30201D] transition-colors hover:bg-[#30201D] hover:text-[#F7E9E3] dark:border-[#E9D4C3]/25 dark:bg-[#1E1513] dark:text-[#E9D4C3] dark:hover:bg-[#D9919E] dark:hover:text-[#1B1210]"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next transformation"
                    onClick={() =>
                      handleSelectSlide((activeIndex + 1) % TRANSFORMATION_CASES.length)
                    }
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#30201D]/20 bg-[#EBC4C5]/60 text-[#30201D] transition-colors hover:bg-[#30201D] hover:text-[#F7E9E3] dark:border-[#E9D4C3]/25 dark:bg-[#1E1513] dark:text-[#E9D4C3] dark:hover:bg-[#D9919E] dark:hover:text-[#1B1210]"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});
