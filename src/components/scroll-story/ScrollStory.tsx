"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ComponentType,
  type ReactNode,
} from "react";
import { MapPlaces, PaymentMarker } from "@/components/map/MapParts";
import { Container } from "@/components/ui/Container";
import { Heading } from "@/components/ui/Heading";
import type { HomeContent } from "@/content/home";
import { check3D } from "@/lib/check3D";
import { markerTransform, trailClip } from "@/lib/paymentRoute";
import { chapterStops, routePositionAt, storyMedia } from "@/lib/scrollStory";
import type { RouteSceneProps } from "./scene/RouteScene";
import { SceneBoundary } from "./SceneBoundary";

const startMarkerStyle = { transform: markerTransform(0) };

type Connection = EventTarget & { saveData?: boolean };
const connection = () =>
  (navigator as Navigator & { connection?: Connection }).connection;

function watchDataSaving(onChange: () => void) {
  connection()?.addEventListener("change", onChange);
  return () => connection()?.removeEventListener("change", onChange);
}

/**
 * One payment in four chapters. The section pins while scrolling moves the payment from
 * Jakarta to Shenzhen. The still version, a finished map above all four chapters, is what
 * the plain classes describe. The `story:` classes turn it into the pinned version, so the
 * right one is in place before any script runs and nothing shifts.
 *
 * The pinned version starts with the flat map. The 3D model replaces it once it has drawn
 * its first frame, and the flat map returns if the model fails or runs slowly.
 */
export function ScrollStory({
  content,
  places,
  nextSection,
  backdrop,
  route,
}: {
  content: HomeContent["scrollStory"];
  places: { from: string; to: string };
  /** The id of the section that "Skip this story" goes to. */
  nextSection: string;
  /** The map drawings, passed in so they stay out of the browser code. */
  backdrop: ReactNode;
  route: ReactNode;
}) {
  const { chapters } = content;
  const [chapter, setChapter] = useState(0);
  const [cannotPlay, setCannotPlay] = useState(false);
  const [Scene, setScene] = useState<ComponentType<RouteSceneProps> | null>(null);
  const [isSceneReady, setIsSceneReady] = useState(false);
  const isSavingData = useSyncExternalStore(
    watchDataSaving,
    () => connection()?.saveData === true,
    () => false,
  );
  const isStill = cannotPlay || isSavingData;

  const trackRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);
  const markerRef = useRef<HTMLDivElement>(null);
  const positionRef = useRef(0);
  const requestFrameRef = useRef<(() => void) | null>(null);

  function showFlatMap() {
    setScene(null);
    setIsSceneReady(false);
  }

  useEffect(() => {
    const track = trackRef.current;
    const trail = trailRef.current;
    const marker = markerRef.current;
    if (!track || !trail || !marker || isStill) return;

    const media = window.matchMedia(storyMedia);
    // Goes up on every restart, so a slow download cannot start an old run.
    let run = 0;
    let release: (() => void) | undefined;

    function show(position: number) {
      const routePosition = routePositionAt(position);
      marker!.style.transform = markerTransform(routePosition);
      trail!.style.clipPath = trailClip(routePosition);
      setChapter(Math.round(position));
      positionRef.current = position;
      requestFrameRef.current?.();
    }

    async function loadScene(thisRun: number) {
      try {
        const { RouteScene } = await import("./scene/RouteScene");
        if (thisRun === run) setScene(() => RouteScene);
      } catch {
        // The flat map is already there and keeps working.
      }
    }

    async function start() {
      const thisRun = run;
      const quality = check3D();
      if (quality === "none") {
        setCannotPlay(true);
        return;
      }
      if (quality === "good") void loadScene(thisRun);
      try {
        const { playOnScroll } = await import("./playOnScroll");
        if (thisRun === run) release = playOnScroll(track!, show);
      } catch {
        if (thisRun === run) setCannotPlay(true);
      }
    }

    // One screen above and below, so the code is ready before the story is reached.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        void start();
      },
      { rootMargin: "100% 0px" },
    );

    function stop() {
      run++;
      observer.disconnect();
      release?.();
      release = undefined;
      setScene(null);
      setIsSceneReady(false);
      // Back to the finished route that the still version shows.
      trail!.style.clipPath = "";
    }

    function restart() {
      stop();
      if (media.matches) observer.observe(track!);
    }

    restart();
    media.addEventListener("change", restart);
    return () => {
      media.removeEventListener("change", restart);
      stop();
    };
  }, [isStill]);

  function scrollToChapter(index: number) {
    const track = trackRef.current;
    if (!track) return;
    const top = track.getBoundingClientRect().top + window.scrollY;
    const distance = track.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + distance * chapterStops[index]!, behavior: "smooth" });
  }

  return (
    <section
      aria-label={content.label}
      data-still={isStill || undefined}
      data-scene={isSceneReady || undefined}
      className="group/story"
    >
      <div ref={trackRef} className="story:h-[300svh] desktop:story:h-[400svh]">
        <div className="bg-water story:sticky story:top-0 story:flex story:h-svh story:flex-col story:overflow-hidden">
          {Scene && !isStill && (
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-0 transition-opacity duration-300 group-data-scene/story:opacity-100"
            >
              <SceneBoundary onError={showFlatMap}>
                <Scene
                  positionRef={positionRef}
                  requestFrameRef={requestFrameRef}
                  places={places}
                  status={chapters[chapter]!.status}
                  onReady={() => setIsSceneReady(true)}
                  onUnusable={showFlatMap}
                />
              </SceneBoundary>
            </div>
          )}
          <div
            aria-hidden="true"
            className="relative h-55 overflow-hidden transition-[opacity,visibility] duration-300 group-data-scene/story:invisible group-data-scene/story:opacity-0 desktop:h-95 story:h-auto story:min-h-0 story:flex-1 story:overflow-visible"
          >
            {backdrop}
            {/* Shows only the start of the route until scrolling draws the rest. */}
            <div
              ref={trailRef}
              className="absolute inset-0 story:[clip-path:inset(0_89.17%_0_0)]"
            >
              {route}
            </div>
            <div className="hidden story:block">
              <MapPlaces {...places} />
              <PaymentMarker
                ref={markerRef}
                testId="story-marker"
                status={chapters[chapter]!.status}
                style={startMarkerStyle}
                labelClassName={statusPosition(chapter, chapters.length - 1)}
              />
            </div>
          </div>

          <div className="border-t-[1.5px] border-ink bg-white story:relative story:z-1 story:order-first story:border-0 story:bg-transparent">
            <Container className="pt-12 pb-18 story:pt-[clamp(1.5rem,7svh,3rem)] story:pb-0 desktop:story:pt-[clamp(1.5rem,10svh,5.5rem)]">
              <ol className="grid gap-6 desktop:grid-cols-4 story:max-w-[480px] story:grid-cols-1">
                {chapters.map((item, index) => (
                  <li
                    key={item.heading}
                    className={`border-t-4 border-route pt-5 story:col-start-1 story:row-start-1 story:border-0 story:pt-0 story:transition-[opacity,translate] story:duration-[500ms,700ms] story:ease-standard ${chapterState(index, chapter)}`}
                  >
                    <Heading
                      level={2}
                      size="item"
                      className="font-stretch-[110%] story:type-heading story:text-chapter"
                    >
                      {item.heading}
                    </Heading>
                    <p className="mt-2 story:mt-[18px] story:max-w-[24em] story:text-medium">
                      {item.text}
                    </p>
                  </li>
                ))}
              </ol>
            </Container>
          </div>

          <div className="hidden border-t-[1.5px] border-ink bg-white transition-[background-color,border-color] duration-300 group-data-scene/story:border-transparent group-data-scene/story:bg-transparent story:relative story:block">
            <Container className="flex flex-wrap items-end justify-between gap-x-8 gap-y-1 pt-5 pb-3 group-data-scene/story:-translate-y-3 desktop:pb-5 desktop:group-data-scene/story:-translate-y-8">
              <div
                role="group"
                aria-label={content.chaptersLabel}
                className="grid w-full grid-cols-4 gap-2 desktop:w-auto desktop:grid-cols-[repeat(4,132px)] desktop:gap-3"
              >
                {chapters.map((item, index) => (
                  <button
                    key={item.status}
                    type="button"
                    onClick={() => scrollToChapter(index)}
                    aria-current={index === chapter ? "step" : undefined}
                    className="flex min-h-12 flex-col text-left text-[0.875rem] font-semibold desktop:text-small"
                  >
                    <span
                      className={`mb-2.5 block h-1 w-full transition-colors duration-500 ${index <= chapter ? "bg-route" : "bg-step-idle"}`}
                    />
                    {item.status}
                  </button>
                ))}
              </div>
              <a
                href={`#${nextSection}`}
                className="py-2.5 text-small font-semibold underline underline-offset-4 hover:text-route-dark"
              >
                {content.skip}
              </a>
            </Container>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Hides the other chapters by sight only. Screen readers can read all four in order. */
function chapterState(index: number, chapter: number) {
  if (index === chapter) return "";
  return `story:opacity-0 ${index < chapter ? "story:-translate-y-6" : "story:translate-y-6"}`;
}

/** Moves the first and last status inwards, so they stay inside narrow phones. */
function statusPosition(chapter: number, lastChapter: number) {
  if (chapter === 0) return "-translate-x-[30%] desktop:-translate-x-1/2";
  if (chapter === lastChapter) return "-translate-x-[70%] desktop:-translate-x-1/2";
  return "-translate-x-1/2";
}
