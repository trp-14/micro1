import { describe, expect, it } from "vitest";
import { PaymentPlayer } from "./paymentPlayer";

const frame = 1000 / 60;

function setUp() {
  const stages: number[] = [];
  const finals: number[] = [];
  const positions: number[] = [];
  const player = new PaymentPlayer({
    onPosition: (position) => positions.push(position),
    onStage: (stage, isFinal) => {
      stages.push(stage);
      if (isFinal) finals.push(stage);
    },
  });
  const run = (ms: number) => {
    for (let time = 0; time < ms; time += frame) player.advance(frame);
  };
  return { player, stages, finals, positions, run };
}

describe("PaymentPlayer", () => {
  it("visits every stage once and stops at the last", () => {
    const { player, stages, finals, positions, run } = setUp();
    player.play();
    run(6000);
    expect(stages).toEqual([0, 1, 2, 3]);
    expect(finals).toEqual([3]);
    expect(positions[0]).toBe(0);
    expect(positions.at(-1)).toBe(2);
    expect(player.isPlaying).toBe(false);
  });

  it("finishes in under five seconds, so it needs no pause button (WCAG 2.2.2)", () => {
    const { player } = setUp();
    player.play();
    let time = 0;
    while (player.isPlaying) {
      player.advance(frame);
      time += frame;
    }
    expect(time).toBeLessThan(5000);
  });

  it("moves backward from where it is, even in the middle of playing", () => {
    const { player, stages, positions, run } = setUp();
    player.play();
    run(1000);
    const from = positions.at(-1)!;
    expect(from).toBeGreaterThan(0);

    positions.length = 0;
    player.moveTo(0);
    run(3000);
    expect(Math.max(...positions)).toBeLessThanOrEqual(from);
    expect(positions.at(-1)).toBe(0);
    expect(stages).toEqual([0, 0]);
  });

  it("jumps without any positions in between", () => {
    const { player, positions, finals } = setUp();
    player.jumpTo(1);
    expect(positions).toEqual([0.75]);
    expect(finals).toEqual([1]);
    expect(player.isPlaying).toBe(false);
  });
});
