export const paymentVolumes = ["1-5", "6-20", "21+"] as const;

export type DemoRequest = {
  name: string;
  email: string;
  volume: (typeof paymentVolumes)[number];
};

export type DemoField = keyof DemoRequest;

/** Not a real field: people never see it, but spam bots tend to fill it in. */
export const honeypotField = "website";

/** What the server answers. "invalid" returns the answers, so a page without JavaScript can show them again. */
export type DemoResult =
  | { status: "idle" }
  | { status: "invalid"; invalidFields: DemoField[]; answers: Record<DemoField, string> }
  | { status: "success"; firstName: string };
