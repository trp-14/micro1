"use server";

import { checkDemoRequest } from "@/lib/checkDemoRequest";
import { honeypotField, type DemoResult } from "@/lib/demoRequest";

/**
 * Checks a demo request again on the server, because browser checks can be skipped.
 * This is a concept project, so the request is not sent, stored or logged.
 */
export async function requestDemo(
  _previous: DemoResult,
  formData: FormData,
): Promise<DemoResult> {
  const read = (field: string) => String(formData.get(field) ?? "");
  const answers = { name: read("name"), email: read("email"), volume: read("volume") };
  const firstName = answers.name.trim().split(/\s+/)[0] ?? "";

  // A bot gets the normal answer, so it does not learn that it was noticed.
  if (read(honeypotField)) return { status: "success", firstName };

  const { invalidFields } = checkDemoRequest(answers);
  if (invalidFields) return { status: "invalid", invalidFields, answers };

  return { status: "success", firstName };
}
