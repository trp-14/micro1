export type Week = "before" | "withArus";

/** Hours spent on supplier payments each day. The company and its numbers are fictional. */
export const workWeek = [
  { day: "monday", before: 1, withArus: 0.5 },
  { day: "tuesday", before: 1.5, withArus: 0 },
  { day: "wednesday", before: 1, withArus: 0.5 },
  { day: "thursday", before: 2, withArus: 0 },
  { day: "friday", before: 4, withArus: 1 },
] as const;

export type WorkDay = (typeof workWeek)[number]["day"];

export function totalHours(week: Week): number {
  return workWeek.reduce((total, day) => total + day[week], 0);
}

/** Bar length from 0 to 1. The longest day of either week fills the bar, so both weeks compare fairly. */
export function barLength(hours: number): number {
  const longest = Math.max(...workWeek.flatMap((day) => [day.before, day.withArus]));
  return hours / longest;
}
