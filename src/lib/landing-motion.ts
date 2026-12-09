const DESKTOP_MOTION_QUERY =
  '(min-width: 1024px) and (prefers-reduced-motion: no-preference)';

export interface ChapterSwitchers {
  readonly activateChapter: (index: number, animate?: boolean) => void;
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

  const stageCard = root.querySelector<HTMLElement>('[data-approach-stage]');
  const steps = [...root.querySelectorAll<HTMLElement>('[data-approach-step]')];
  if (steps.length === 0) return;

  let current = 0;
  const setStage = (nextIndex: number): void => {
    if (nextIndex === current) return;
    current = nextIndex;
    switchers.activateChapter(nextIndex, false);
    if (!stageCard) return;
    gsap.fromTo(
      stageCard,
      { y: 10, opacity: 0.4 },
      {
        y: 0,
        opacity: 1,
        duration: 0.32,
        ease: 'power2.out',
        overwrite: 'auto',
      },
    );
  };

  steps.forEach((stepEl, index) => {
    ScrollTrigger.create({
      trigger: stepEl,
      start: 'top 55%',
      end: 'bottom 45%',
      onEnter: () => setStage(index),
      onEnterBack: () => setStage(index),
    });
  });
}
