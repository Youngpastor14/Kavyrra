import { Component, ReactNode, Suspense, lazy, useEffect, useState } from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { BRAND } from '../data/kavyrraData';

const LazyHeroScene = lazy(() => import('./HeroScene'));

interface HeroSectionProps {
  onExploreExperiences: () => void;
  onDiscoverBrand: () => void;
}

class WebGLErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: ReactNode; children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function HeroFallbackVisual() {
  return (
    <div
      aria-hidden="true"
      className="relative h-full w-full overflow-hidden bg-[#09090D]"
    >
      <img
        src="/src/assets/images/event_afterglow_lagos_1796867768690.jpg"
        alt=""
        referrerPolicy="no-referrer"
        className="h-full w-full object-cover opacity-48"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#09090D]/72 via-[#09090D]/45 to-[#09090D]" />
    </div>
  );
}

export function HeroSection({
  onExploreExperiences,
  onDiscoverBrand,
}: HeroSectionProps) {
  const [webGLState, setWebGLState] = useState<{
    supported: boolean;
    isSoftwareGl: boolean;
    reducedMotion: boolean;
    contextLost: boolean;
  }>({
    supported: false,
    isSoftwareGl: false,
    reducedMotion: false,
    contextLost: false,
  });

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let supported = false;
    let isSoftware = false;

    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
      if (gl) {
        supported = true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param) || '');
        isSoftware = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
        gl.getExtension('WEBGL_lose_context')?.loseContext();
      }
    } catch {
      supported = false;
    }

    setWebGLState({
      supported,
      isSoftwareGl: isSoftware,
      reducedMotion: reduced,
      contextLost: false,
    });
  }, []);

  return (
    <section
      aria-label="KAVYRRA Monumental Hero Experience"
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#09090D] pt-16 flex items-end"
    >
      {/* 3D Canvas or Graceful Non-WebGL Architectural Fallback */}
      <div className="absolute inset-0 z-0">
        {webGLState.supported && !webGLState.contextLost ? (
          <WebGLErrorBoundary fallback={<HeroFallbackVisual />}>
            <Suspense fallback={<HeroFallbackVisual />}>
              <LazyHeroScene
                isSoftwareGl={webGLState.isSoftwareGl}
                reducedMotion={webGLState.reducedMotion}
                onContextLost={() =>
                  setWebGLState((prev) => ({ ...prev, contextLost: true }))
                }
              />
            </Suspense>
          </WebGLErrorBoundary>
        ) : (
          <HeroFallbackVisual />
        )}
      </div>

      {/* Measured contrast scrim anchored to left/bottom typography zone */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-[#09090D] via-[#09090D]/42 to-[#09090D]/30"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#09090D]/92 via-[#09090D]/48 to-transparent lg:via-[#09090D]/30"
      />

      {/* Semantic Foreground DOM Overlay */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pb-10 pt-24 md:px-8 lg:px-12 lg:pb-16">
        <div className="max-w-[680px]">
          <p className="mb-4 text-xs font-medium tracking-[0.22em] uppercase text-[#D6C8FF]">
            {BRAND.name} ({BRAND.pronunciation}) <span aria-hidden="true">·</span> {BRAND.descriptor}
          </p>

          <h1 className="font-display text-[2.35rem] font-bold leading-[1.01] tracking-[-0.02em] text-[#F4F2F8] sm:text-5xl lg:text-[3.85rem] xl:text-[4.65rem] xl:leading-[0.98]">
            NOT JUST AN EVENT.
            <span className="mt-1.5 block text-[#D6C8FF]">
              A DIFFERENT KIND OF EXPERIENCE.
            </span>
          </h1>

          <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-[#F4F2F8]/85 sm:text-lg">
            Discover extraordinary gatherings, unforgettable performances and experiences that bring culture to life.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5 sm:gap-4">
            <button
              type="button"
              onClick={onExploreExperiences}
              className="inline-flex min-h-[46px] items-center gap-2.5 rounded-sm bg-[#7228F5] px-6 py-3 text-sm font-semibold text-[#F4F2F8] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#8442f7] active:scale-[0.98]"
            >
              <span>Explore experiences</span>
              <ArrowDownRight className="h-4 w-4 text-[#D6C8FF]" />
            </button>

            <button
              type="button"
              onClick={onDiscoverBrand}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-sm border border-[#F4F2F8]/28 bg-[#09090D]/80 px-6 py-3 text-sm font-semibold text-[#F4F2F8] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#D6C8FF] hover:text-[#D6C8FF]"
            >
              <span>Discover KAVYRRA</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-[#F4F2F8]/14 pt-4 text-xs text-[#D6C8FF]/85">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>Lagos</span>
            <span aria-hidden="true">·</span>
            <span>Accra</span>
            <span aria-hidden="true">·</span>
            <span>Dubai</span>
            <span aria-hidden="true">·</span>
            <span>London</span>
          </div>
          <p className="hidden sm:block text-[#F4F2F8]/70">
            Interactive spatial installation
          </p>
        </div>
      </div>
    </section>
  );
}
