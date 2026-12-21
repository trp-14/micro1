import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { chapterMoves } from "@/lib/scrollStory";

/**
 * Reports the chapter position (0 to 3) as `track` scrolls past. CSS does the pinning.
 * Returns a function that releases everything. This is the only file that uses GSAP, and
 * it loads when the story is about one screen away.
 */
export function playOnScroll(track: HTMLElement, onPosition: (position: number) => void) {
  gsap.registerPlugin(ScrollTrigger);
  const story = { position: 0 };

  const timeline = gsap.timeline({
    defaults: { ease: "power1.inOut" },
    onUpdate: () => onPosition(story.position),
    scrollTrigger: {
      trigger: track,
      start: "top top",
      end: "bottom bottom",
      // Catches up over 0.4s, which smooths the steps of a mouse wheel.
      scrub: 0.4,
    },
  });
  for (const { chapter, start, end } of chapterMoves) {
    timeline.to(story, { position: chapter, duration: end - start }, start);
  }
  // Makes the timeline exactly 1 long, so its time equals the share scrolled.
  timeline.set({}, {}, 1);

  // Content above can change height, for example when the phone menu opens.
  let trackTop = track.getBoundingClientRect().top + window.scrollY;
  const observer = new ResizeObserver(() => {
    const top = track.getBoundingClientRect().top + window.scrollY;
    if (Math.abs(top - trackTop) < 1) return;
    trackTop = top;
    ScrollTrigger.refresh();
  });
  observer.observe(document.body);

  return () => {
    observer.disconnect();
    timeline.scrollTrigger?.kill();
    timeline.kill();
  };
}
