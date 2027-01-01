// Product loops: muted, only while on screen, one at a time. Every loop has a pause button.
// A frame with several recordings plays the one its buttons choose, or the one for the width of the screen.
// With reduced motion nothing starts by itself: the still stays, and the button can play it.

export {}; // a module, so its names stay its own

interface Loop {
  root: HTMLElement;
  videos: HTMLVideoElement[];
  button: HTMLButtonElement;
  /** how much of it is on screen, 0 to 1 */
  visible: number;
  /** stopped by the visitor, or by their reduced motion setting */
  paused: boolean;
}

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

const loops: Loop[] = [...document.querySelectorAll<HTMLElement>('[data-loop]')].map((root) => ({
  root,
  videos: [...root.querySelectorAll('video')],
  button: root.querySelector<HTMLButtonElement>('[data-toggle]')!,
  visible: 0,
  paused: reducedMotion.matches,
}));

/** CSS hides a recording that is not for this width. It must not play, and so is never downloaded. */
const displayed = (video: HTMLVideoElement) => video.getClientRects().length > 0;

function chosen({ root, videos }: Loop) {
  const id = root.querySelector<HTMLInputElement>('input:checked')?.value;
  return (id && root.querySelector<HTMLVideoElement>(`[data-view='${id}'] video`)) || videos.find(displayed);
}

function update() {
  const [current] = loops
    .filter((loop) => !loop.paused && loop.visible >= 0.25)
    .sort((a, b) => b.visible - a.visible);

  for (const loop of loops) {
    loop.button.toggleAttribute('data-paused', loop.paused);
    loop.button.setAttribute('aria-label', loop.paused ? 'Play recording' : 'Pause recording');
    const active = loop === current ? chosen(loop) : undefined;
    for (const video of loop.videos) if (video !== active) video.pause();
    if (active?.paused) {
      active.play().catch((error: DOMException) => {
        // The browser refused, for example in low power mode. Offer the play button instead.
        if (error.name !== 'NotAllowedError') return;
        loop.paused = true;
        update();
      });
    }
  }
}

const ratios = new Map<Element, number>();
const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) ratios.set(entry.target, entry.intersectionRatio);
    // The videos of one frame lie on each other. One hidden at this width is never on screen,
    // and when the width changes, its place is taken by the other.
    for (const loop of loops) loop.visible = Math.max(...loop.videos.map((video) => ratios.get(video) ?? 0));
    update();
  },
  { threshold: [0, 0.25, 0.5, 0.75, 1] }
);

for (const loop of loops) {
  const { root, videos, button } = loop;
  for (const video of videos) {
    // Begin at the moment the still shows, so the picture does not jump when the loop takes over.
    video.addEventListener('loadedmetadata', () => (video.currentTime = Number(video.dataset.start)), { once: true });
    video.addEventListener('playing', () => video.classList.add('playing'), { once: true });
  }
  // Another recording was chosen: it begins at its still too.
  root.addEventListener('change', () => {
    const video = chosen(loop);
    if (video && video.readyState > 0) video.currentTime = Number(video.dataset.start);
    update();
  });
  button.addEventListener('click', () => {
    loop.paused = !loop.paused;
    update();
  });
  button.hidden = false;
  for (const video of videos) observer.observe(video);
}

reducedMotion.addEventListener('change', () => {
  for (const loop of loops) loop.paused = reducedMotion.matches;
  update();
});
