import { lastStage, stops } from "@/lib/paymentRoute";

/** How long the payment rests at the start and at each stage on the way. */
const pauseMs = 400;

type Step = { type: "wait"; ms: number } | { type: "move"; stage: number };

type PlayerEvents = {
  /** Called on every frame of movement. Must not set React state. */
  onPosition: (position: number) => void;
  /** Called when a stage is reached. `isFinal` is true when nothing follows. */
  onStage: (stage: number, isFinal: boolean) => void;
};

function moveDuration(from: number, to: number) {
  return 500 + Math.abs(to - from) * 1100;
}

function easeInOut(t: number) {
  return t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
}

/**
 * Plays the payment along the route. It has no clock of its own: the caller passes
 * the time that went by, so not calling `advance` pauses it exactly where it is.
 */
export class PaymentPlayer {
  private position: number = stops[lastStage]!;
  private steps: Step[] = [];
  private elapsed = 0;
  private moveStart = 0;

  constructor(private readonly events: PlayerEvents) {}

  get isPlaying() {
    return this.steps.length > 0;
  }

  /** Plays the whole payment from the first stage. */
  play() {
    this.place(stops[0]);
    this.events.onStage(0, false);
    this.start([
      { type: "wait", ms: pauseMs },
      { type: "move", stage: 1 },
      { type: "wait", ms: pauseMs },
      { type: "move", stage: 2 },
      { type: "wait", ms: pauseMs },
      { type: "move", stage: 3 },
    ]);
  }

  /** Moves from wherever the payment is now to a stage, forward or backward. */
  moveTo(stage: number) {
    this.start([{ type: "move", stage }]);
  }

  /** Shows a stage at once, for visitors who prefer reduced motion. */
  jumpTo(stage: number) {
    this.steps = [];
    this.place(stops[stage]!);
    this.events.onStage(stage, true);
  }

  /** Moves the timeline forward by `ms`. */
  advance(ms: number) {
    let remaining = ms;

    while (remaining > 0 && this.steps[0]) {
      const step = this.steps[0];
      const duration =
        step.type === "wait" ? step.ms : moveDuration(this.moveStart, stops[step.stage]!);
      const used = Math.min(remaining, duration - this.elapsed);
      this.elapsed += used;
      remaining -= used;

      if (step.type === "move") {
        const progress = easeInOut(this.elapsed / duration);
        const target = stops[step.stage]!;
        this.place(this.moveStart + (target - this.moveStart) * progress);
      }

      if (this.elapsed < duration) return;
      this.start(this.steps.slice(1));
      if (step.type === "move") this.events.onStage(step.stage, !this.isPlaying);
    }
  }

  private start(steps: Step[]) {
    this.steps = steps;
    this.elapsed = 0;
    this.moveStart = this.position;
  }

  private place(position: number) {
    this.position = position;
    this.events.onPosition(position);
  }
}
