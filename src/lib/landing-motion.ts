const DESKTOP_MOTION_QUERY =
  '(min-width: 1024px) and (prefers-reduced-motion: no-preference)';
const SVG_VIEW_W = 800;
const SVG_VIEW_H = 560;

export interface ChapterSwitchers {
  readonly activateChapter: (index: number, animate?: boolean) => void;
}

interface CurveContext {
  readonly totalLength: number;
  width: number;
  height: number;
}

function revealStep(stepEl: HTMLElement, visible: boolean): void {
  stepEl.classList.toggle('opacity-35', !visible);
  stepEl.classList.toggle('translate-y-2', !visible);
  stepEl.classList.toggle('opacity-100', visible);
  stepEl.classList.toggle('translate-y-0', visible);
}

function updateCurveProgress(
  trail: SVGPathElement,
  star: HTMLElement,
  ctx: CurveContext,
  progress: number,
): void {
  const clamped = Math.max(0, Math.min(1, progress));
  trail.style.strokeDashoffset = String(ctx.totalLength * (1 - clamped));
  const pt = trail.getPointAtLength(ctx.totalLength * clamped);
  const px = (pt.x / SVG_VIEW_W) * ctx.width;
  const py = (pt.y / SVG_VIEW_H) * ctx.height;
  star.style.transform = `translate3d(${px}px, ${py}px, 0) translate(-50%, -50%)`;
  star.style.opacity = clamped > 0.01 ? '1' : '0.85';
}

export async function mountLandingMotion(
  root: HTMLElement,
  switchers: ChapterSwitchers,
): Promise<void> {
  if (!window.matchMedia(DESKTOP_MOTION_QUERY).matches) return;

  const [{ gsap }, { ScrollTrigger }] = await Promise.all([
    import('gsap'),
    import('gsap/ScrollTrigger'),
  ]);
  gsap.registerPlugin(ScrollTrigger);

  const trackWrap = root.querySelector<HTMLElement>('[data-approach-track]');
  const trail = root.querySelector<SVGPathElement>('[data-approach-trail]');
  const star = root.querySelector<HTMLElement>('[data-approach-star]');
  const steps = [...root.querySelectorAll<HTMLElement>('[data-approach-step]')];
  if (!trackWrap || !trail || !star || steps.length === 0) return;

  const ctx: CurveContext = {
    totalLength: trail.getTotalLength(),
    width: trackWrap.clientWidth,
    height: trackWrap.clientHeight,
  };
  ScrollTrigger.addEventListener('refreshInit', () => {
    ctx.width = trackWrap.clientWidth;
    ctx.height = trackWrap.clientHeight;
  });

  trail.style.strokeDasharray = String(ctx.totalLength);
  updateCurveProgress(trail, star, ctx, 0);
  steps.forEach((el, idx) => revealStep(el, idx === 0));

  let current = 0;
  ScrollTrigger.create({
    trigger: trackWrap,
    start: 'top 70%',
    end: 'bottom 78%',
    scrub: 0.55,
    onUpdate: (self) => {
      updateCurveProgress(trail, star, ctx, self.progress);
      const unlocked = self.progress < 0.38 ? 0 : self.progress < 0.78 ? 1 : 2;
      if (unlocked !== current) {
        current = unlocked;
        steps.forEach((el, idx) => revealStep(el, idx <= unlocked));
        switchers.activateChapter(unlocked, false);
      }
    },
  });
}
