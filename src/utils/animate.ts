/**
 * Runs an animation only while its element is on screen and the tab is visible,
 * so hidden drawings cost nothing. Returns a function that stops it.
 */
export const animateWhileVisible = (element: Element, draw: () => void) => {
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let frame = 0;
  let onScreen = false;

  const loop = () => {
    draw();
    frame = requestAnimationFrame(loop);
  };
  const update = () => {
    const run = onScreen && !document.hidden && !calm;
    if (run && !frame) frame = requestAnimationFrame(loop);
    if (!run && frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    }
  };
  const observer = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    if (onScreen && calm) draw();
    update();
  });
  observer.observe(element);
  document.addEventListener('visibilitychange', update);

  return () => {
    observer.disconnect();
    document.removeEventListener('visibilitychange', update);
    cancelAnimationFrame(frame);
  };
};
