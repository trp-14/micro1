// The small build of Zod: the same checks with much less code in the browser.
import * as z from "zod/mini";
import { paymentVolumes, type DemoField, type DemoRequest } from "@/lib/demoRequest";

/** The rules for the demo form. The browser and the server both use this schema. */
const schema: z.ZodMiniType<DemoRequest> = z.object({
  name: z.string().check(z.trim(), z.minLength(1), z.maxLength(100)),
  email: z
    .string()
    .check(z.trim(), z.maxLength(254, { abort: true }), z.regex(/^\S+@\S+\.\S+$/)),
  volume: z.enum(paymentVolumes),
});

type CheckedRequest =
  | { data: DemoRequest; invalidFields?: never }
  | { data?: never; invalidFields: DemoField[] };

/** Returns the cleaned answers, or the fields that need attention. */
export function checkDemoRequest(answers: unknown): CheckedRequest {
  const result = schema.safeParse(answers);
  if (result.success) return { data: result.data };

  const fields = result.error.issues.map((issue) => issue.path[0] as DemoField);
  return { invalidFields: [...new Set(fields)] };
}
