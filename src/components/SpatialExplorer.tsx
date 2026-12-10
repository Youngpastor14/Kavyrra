import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, MoveHorizontal } from 'lucide-react';
import { EventCategory, KavyrraEvent } from '../types/kavyrra';
import { MediaVisual } from './MediaVisual';

interface SpatialExplorerProps {
  events: KavyrraEvent[];
  onSelectEvent: (slug: string) => void;
  onViewAll: () => void;
}

const CATEGORIES: ('All' | EventCategory)[] = [
  'All',
  'Music Festival',
  'Exclusive Nightlife',
  'Cultural Experience',
  'Private Concept',
];

export function SpatialExplorer({
  events,
  onSelectEvent,
  onViewAll,
}: SpatialExplorerProps) {
  const prefersReducedMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<'All' | EventCategory>('All');
  const [activeIndex, setActiveIndex] = useState(0);
  const [stageWidth, setStageWidth] = useState(1200);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const focusedTiltRef = useRef<HTMLDivElement>(null);
  const dragStartX = useRef<number | null>(null);
  const dragDeltaX = useRef(0);
  const rafTiltId = useRef<number | null>(null);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const updateWidth = () => {
      setStageWidth(el.clientWidth || 1200);
    };
    updateWidth();
    const ro = new ResizeObserver(updateWidth);
    ro.observe(el);
    return () => {
      ro.disconnect();
      if (rafTiltId.current !== null) {
        cancelAnimationFrame(rafTiltId.current);
      }
    };
  }, []);

  const filteredEvents = useMemo(() => {
    if (selectedCategory === 'All') return events;
    return events.filter((ev) => ev.category === selectedCategory);
  }, [events, selectedCategory]);

  useEffect(() => {
    setActiveIndex(0);
  }, [selectedCategory]);

  const activeEvent = filteredEvents[activeIndex] ?? filteredEvents[0];

  const stepIndex = useCallback(
    (direction: number) => {
      if (filteredEvents.length <= 1) return;
      setActiveIndex((prev) => {
        const next = prev + direction;
        if (next < 0) return filteredEvents.length - 1;
        if (next >= filteredEvents.length) return 0;
        return next;
      });
    },
    [filteredEvents.length]
  );

  const applyTilt = (rx: number, ry: number) => {
    if (rafTiltId.current !== null) {
      cancelAnimationFrame(rafTiltId.current);
    }
    rafTiltId.current = requestAnimationFrame(() => {
      if (focusedTiltRef.current) {
        focusedTiltRef.current.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      }
    });
  };

  const handlePointerMoveStage = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current !== null) {
      const dx = e.clientX - dragStartX.current;
      dragDeltaX.current = dx;
      setDragOffset(Math.max(-130, Math.min(130, dx * 0.45)));
      return;
    }

    if (prefersReducedMotion || !stageRef.current || stageWidth < 768) return;
    const rect = stageRef.current.getBoundingClientRect();
    const normX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const normY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    applyTilt(-normY * 4.5, normX * 6.5);
  };

  const handlePointerDownStage = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button, a')) return;
    dragStartX.current = e.clientX;
    dragDeltaX.current = 0;
    setIsDragging(true);
  };

  const finishDrag = () => {
    if (dragStartX.current === null) return;
    const delta = dragDeltaX.current;
    dragStartX.current = null;
    dragDeltaX.current = 0;
    setIsDragging(false);
    setDragOffset(0);

    if (Math.abs(delta) > 42) {
      stepIndex(delta < 0 ? 1 : -1);
    }
  };

  const getRelativeOffset = (idx: number) => {
    const total = filteredEvents.length;
    let diff = idx - activeIndex;
    if (total > 2) {
      if (diff > total / 2) diff -= total;
      if (diff < -total / 2) diff += total;
    }
    return diff;
  };

  // Responsive spacing math for 390px, 768px, and 1440px
  const isCompact = stageWidth < 640;
  const isTablet = stageWidth >= 640 && stageWidth < 1024;
  const cardSpreadX = isCompact
    ? stageWidth * 0.72
    : isTablet
      ? stageWidth * 0.44
      : Math.min(340, stageWidth * 0.27);
  const depthStep = isCompact ? 115 : 155;

  return (
    <section
      id="spatial-explorer"
      aria-label="Spatial Experience Explorer"
      className="relative overflow-hidden border-t border-[#F4F2F8]/10 bg-[#09090D] py-16 md:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 h-[480px] -translate-y-1/2 bg-[radial-gradient(ellipse_at_center,rgba(114,40,245,0.14)_0%,rgba(9,9,13,0)_70%)]"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 md:px-8 lg:px-12">
        {/* Editorial Header + Single-Row Responsive Filter Strip */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#D6C8FF]">
              Spatial Discovery
            </p>
            <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-[#F4F2F8] sm:text-4xl lg:text-[2.75rem]">
              Explore Worlds in Depth
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#F4F2F8]/75 sm:text-base">
              Drag, swipe, or tap any suspended frame to focus its architecture and enter the experience.
            </p>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 -mx-5 px-5 sm:mx-0 sm:px-0">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[40px] rounded-sm px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    active
                      ? 'bg-[#7228F5] text-[#F4F2F8]'
                      : 'border border-[#F4F2F8]/12 bg-[#09090D] text-[#D6C8FF]/80 hover:border-[#D6C8FF]/40 hover:text-[#F4F2F8]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive 3D Spatial Stage */}
        <div
          ref={stageRef}
          tabIndex={0}
          role="region"
          aria-roledescription="Spatial card carousel"
          aria-label="Suspended event cards"
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') {
              e.preventDefault();
              stepIndex(1);
            } else if (e.key === 'ArrowLeft') {
              e.preventDefault();
              stepIndex(-1);
            }
          }}
          onPointerDown={handlePointerDownStage}
          onPointerMove={handlePointerMoveStage}
          onPointerUp={finishDrag}
          onPointerCancel={finishDrag}
          onPointerLeave={() => {
            finishDrag();
            applyTilt(0, 0);
          }}
          className={`relative mt-10 h-[360px] sm:h-[460px] lg:h-[520px] w-full select-none overflow-hidden border-y border-[#F4F2F8]/12 bg-[#09090D] ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
          style={{ perspective: '1400px', touchAction: 'pan-y' }}
        >
          {/* Minimal Crosshair Axes */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-[#7228F5]/30 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#D6C8FF]/12 to-transparent"
          />

          <div
            className="relative flex h-full w-full items-center justify-center"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {filteredEvents.map((event, idx) => {
              const offset = getRelativeOffset(idx);
              const isFocused = offset === 0;
              const absOffset = Math.abs(offset);

              const translateX = offset * cardSpreadX + (isFocused ? dragOffset : dragOffset * 0.45);
              const translateY = absOffset === 0 ? -6 : absOffset === 1 ? 14 : 28;
              const translateZ = isFocused ? 95 : -absOffset * depthStep;
              const rotateY = isFocused ? 0 : offset * (isCompact ? -10 : -15);
              const scale = isFocused ? 1 : Math.max(0.7, 0.85 - absOffset * 0.1);
              const opacity =
                absOffset > (isCompact ? 1 : 2)
                  ? 0
                  : isFocused
                    ? 1
                    : Math.max(0.35, 0.72 - absOffset * 0.22);
              const zIndex = 30 - absOffset * 5;

              return (
                <motion.div
                  key={event.slug}
                  animate={{
                    x: translateX,
                    y: translateY,
                    z: translateZ,
                    rotateY,
                    scale,
                    opacity,
                  }}
                  transition={
                    prefersReducedMotion
                      ? { duration: 0.12 }
                      : {
                          type: 'spring',
                          stiffness: isDragging ? 400 : 230,
                          damping: isDragging ? 38 : 28,
                          mass: 0.85,
                        }
                  }
                  style={{
                    zIndex,
                    transformStyle: 'preserve-3d',
                  }}
                  className="absolute w-[78vw] max-w-[330px] sm:w-[420px] sm:max-w-none lg:w-[540px] aspect-[16/10]"
                >
                  <div
                    ref={isFocused ? focusedTiltRef : undefined}
                    style={{
                      transition: 'transform 160ms cubic-bezier(0.16, 1, 0.3, 1)',
                      transformStyle: 'preserve-3d',
                    }}
                    className={`group relative h-full w-full overflow-hidden rounded-sm border transition-colors duration-150 ${
                      isFocused
                        ? 'border-[#D6C8FF]/50 shadow-[0_24px_72px_rgba(114,40,245,0.22)] cursor-pointer'
                        : 'border-[#F4F2F8]/14 cursor-pointer hover:border-[#D6C8FF]/35'
                    }`}
                    onClick={() => {
                      if (Math.abs(dragDeltaX.current) > 12) return;
                      if (isFocused) {
                        onSelectEvent(event.slug);
                      } else {
                        setActiveIndex(idx);
                      }
                    }}
                  >
                    <MediaVisual
                      src={event.image}
                      alt={`${event.title} — ${event.location} ${event.category}`}
                      title={event.title}
                      subtitle={`${event.location} · ${event.category}`}
                      variant={event.visualTheme}
                      className="h-full w-full"
                      imgClassName="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.025]"
                    />

                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#09090D] via-[#09090D]/48 to-transparent"
                    />

                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4 sm:p-6">
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-[#D6C8FF] truncate">
                          {event.location} <span aria-hidden="true">·</span> {event.category}
                        </p>
                        <h3 className="mt-1 font-display text-xl font-bold tracking-tight text-[#F4F2F8] sm:text-3xl">
                          {event.title}
                        </h3>
                        <p className="mt-1 line-clamp-1 sm:line-clamp-2 max-w-sm text-xs leading-relaxed text-[#F4F2F8]/80 sm:text-sm">
                          {event.concept}
                        </p>
                      </div>

                      {isFocused && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectEvent(event.slug);
                          }}
                          aria-label={`Open ${event.title} details`}
                          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-[#7228F5] text-[#F4F2F8] transition-colors duration-150 hover:bg-[#FF593D]"
                        >
                          <ArrowUpRight className="h-5 w-5" />
                        </button>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="pointer-events-none absolute bottom-3.5 right-4 hidden items-center gap-2 text-xs text-[#D6C8FF]/70 sm:flex">
            <MoveHorizontal className="h-3.5 w-3.5" />
            <span>Drag or select card</span>
          </div>
        </div>

        {/* Focused Selection Bar */}
        {activeEvent && (
          <div className="mt-5 flex flex-col gap-4 border-b border-[#F4F2F8]/10 pb-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#D6C8FF]/85">
                <span className="tabular-nums font-semibold text-[#FF593D]">
                  {String(activeIndex + 1).padStart(2, '0')} /{' '}
                  {String(filteredEvents.length).padStart(2, '0')}
                </span>
                <span aria-hidden="true">·</span>
                <span className="truncate">{activeEvent.venue}</span>
              </div>
              <p className="mt-1 font-display text-lg font-semibold text-[#F4F2F8] truncate">
                {activeEvent.title} — {activeEvent.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => stepIndex(-1)}
                aria-label="Previous experience"
                className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#F4F2F8]/18 bg-[#09090D] text-[#F4F2F8] transition-colors duration-150 hover:border-[#D6C8FF] hover:text-[#D6C8FF]"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => stepIndex(1)}
                aria-label="Next experience"
                className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#F4F2F8]/18 bg-[#09090D] text-[#F4F2F8] transition-colors duration-150 hover:border-[#D6C8FF] hover:text-[#D6C8FF]"
              >
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => onSelectEvent(activeEvent.slug)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-[#7228F5] px-5 py-2.5 text-xs font-semibold text-[#F4F2F8] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#8442f7]"
              >
                <span>Open Experience</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={onViewAll}
                className="inline-flex min-h-[44px] items-center rounded-sm border border-[#F4F2F8]/18 px-4 py-2.5 text-xs font-medium text-[#D6C8FF] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#D6C8FF] hover:text-[#F4F2F8]"
              >
                All Experiences
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
