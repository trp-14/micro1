"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import type { HomeContent } from "@/content/home";
import { lastStage, pointAt, routePath, stops } from "@/lib/paymentRoute";
import { PaymentPlayer } from "./paymentPlayer";

/*
 * The marker layer is as large as the map, so moving it by a percentage of its own
 * size puts the marker at that percentage of the map. No measuring, no resize handling.
 */
function markerTransform(position: number) {
  const { x, y } = pointAt(position);
  return `translate(${x}%, ${y}%)`;
}

function trailClip(position: number) {
  return `inset(0 ${100 - pointAt(position).x}% 0 0)`;
}

const finalPosition = stops[lastStage]!;
const finalMarkerStyle = { transform: markerTransform(finalPosition) };
const finalTrailStyle = { clipPath: trailClip(finalPosition) };

const portClass = "absolute -m-2 size-4 rounded-full border-3 border-ink bg-white";

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * The sample payment: the map, and the stages that move it. The server sends the
 * finished state, so the map makes sense before the script runs or without it.
 * `children` is the drawing of the map.
 */
export function PaymentTracker({
  content,
  children,
}: {
  content: HomeContent["payment"];
  children: ReactNode;
}) {
  const [stage, setStage] = useState(lastStage);
  const [announcement, setAnnouncement] = useState("");
  const mapRef = useRef<HTMLDivElement>(null);
  const markerRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<PaymentPlayer>(null);
  const resumeRef = useRef<() => void>(null);
  // The first play starts by itself, so it stays quiet for screen readers.
  const isVisitorActionRef = useRef(false);

  const { stages } = content;
  const describeStage = useCallback(
    (index: number) => {
      const { name, time, note } = stages[index]!;
      return `${name}, ${time}. ${note}.`;
    },
    [stages],
  );

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const player = new PaymentPlayer({
      onPosition(position) {
        if (markerRef.current) {
          markerRef.current.style.transform = markerTransform(position);
        }
        if (trailRef.current) trailRef.current.style.clipPath = trailClip(position);
      },
      onStage(reached, isFinal) {
        setStage(reached);
        if (isFinal && isVisitorActionRef.current) {
          setAnnouncement(describeStage(reached));
        }
      },
    });

    let frame = 0;
    let previousTime = 0;
    let isOnScreen = false;

    function tick(time: number) {
      frame = 0;
      if (previousTime) player.advance(time - previousTime);
      previousTime = time;
      resume();
    }

    /** Runs the next frame, but only while there is something to see. */
    function resume() {
      if (frame) return;
      if (player.isPlaying && isOnScreen && !document.hidden) {
        frame = requestAnimationFrame(tick);
      } else {
        previousTime = 0;
      }
    }

    function handleVisibility() {
      if (document.hidden) {
        cancelAnimationFrame(frame);
        frame = 0;
        previousTime = 0;
      } else {
        resume();
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      isOnScreen = entry?.isIntersecting ?? false;
      resume();
    });
    observer.observe(map);
    document.addEventListener("visibilitychange", handleVisibility);

    playerRef.current = player;
    resumeRef.current = resume;
    if (!prefersReducedMotion()) player.play();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
      playerRef.current = null;
      resumeRef.current = null;
    };
  }, [describeStage]);

  function choose(action: "replay" | number) {
    const player = playerRef.current;
    if (!player) return;
    isVisitorActionRef.current = true;
    setAnnouncement("");

    if (prefersReducedMotion()) {
      player.jumpTo(action === "replay" ? lastStage : action);
    } else if (action === "replay") {
      player.play();
    } else {
      player.moveTo(action);
    }
    resumeRef.current?.();
  }

  return (
    <>
      <div
        ref={mapRef}
        role="img"
        aria-label={content.mapLabel}
        className="relative mt-6 h-65 overflow-hidden desktop:h-105 desktop:overflow-visible"
      >
        {children}

        <div ref={trailRef} className="absolute inset-0" style={finalTrailStyle}>
          <svg viewBox="0 0 1200 420" preserveAspectRatio="none" className="size-full">
            <path
              d={routePath}
              fill="none"
              strokeWidth="5"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              className="stroke-route"
            />
          </svg>
        </div>

        <div className={`${portClass} top-[71.4%] left-[10.83%]`} />
        <div className={`${portClass} top-[33.3%] left-[90%]`} />
        <div className="absolute top-[71.4%] left-[10.83%] translate-x-[34px] translate-y-[6px] font-bold font-stretch-[112%]">
          {content.from}
        </div>
        <div className="absolute top-[33.3%] left-[90%] translate-x-[calc(-100%-4px)] translate-y-[58px] font-bold font-stretch-[112%] desktop:translate-x-[calc(-100%-22px)] desktop:translate-y-[10px]">
          {content.to}
        </div>

        <div
          ref={markerRef}
          data-testid="payment-marker"
          className="pointer-events-none absolute inset-0"
          style={finalMarkerStyle}
        >
          <div className="absolute -top-[13px] -left-[13px] size-[26px] rounded-full border-4 border-white bg-route" />
          <div className="absolute top-0 left-0 -translate-x-1/2 translate-y-[calc(-100%-24px)] rounded-panel bg-route px-3 py-2 text-note leading-[1.2] font-semibold whitespace-nowrap text-white">
            {stages[stage]!.name}
          </div>
        </div>
      </div>

      <div className="border-t-[1.5px] border-ink bg-white">
        <Container className="pt-6 pb-8">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-1 text-small">
            <p>
              {content.sampleLabel} <strong>{content.sampleAmount}</strong>{" "}
              {content.sampleRest}{" "}
              <span className="noscript:hidden">{content.sampleHint}</span>
            </p>
            <button
              type="button"
              onClick={() => choose("replay")}
              className="min-h-11 font-semibold text-route-dark underline underline-offset-4 noscript:hidden"
            >
              {content.replay}
            </button>
          </div>

          <ol className="grid grid-cols-1 desktop:grid-cols-4 desktop:gap-5">
            {stages.map((item, index) => (
              <li key={item.name}>
                <button
                  type="button"
                  onClick={() => choose(index)}
                  aria-current={index === stage ? "step" : undefined}
                  className="flex w-full flex-col pb-3.5 text-left"
                >
                  <span
                    className={`mb-3.5 block h-1 w-full transition-colors duration-350 ${index <= stage ? "bg-route" : "bg-line"}`}
                  />
                  <span
                    className={`text-medium leading-[1.55] font-semibold font-stretch-[108%] transition-colors duration-350 ${index === stage ? "text-route-dark" : "text-ink"}`}
                  >
                    {item.name}
                  </span>
                  <span className="text-small text-muted">
                    {item.time}. {item.note}
                  </span>
                </button>
              </li>
            ))}
          </ol>
          <p aria-live="polite" className="sr-only">
            {announcement}
          </p>
        </Container>
      </div>
    </>
  );
}
