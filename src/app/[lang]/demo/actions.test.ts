import { describe, expect, it } from "vitest";
import { requestDemo } from "./actions";

function submit(answers: Record<string, string>) {
  const formData = new FormData();
  for (const [field, value] of Object.entries(answers)) formData.set(field, value);
  return requestDemo({ status: "idle" }, formData);
}

describe("requestDemo", () => {
  it("accepts a valid request and returns only the first name", async () => {
    expect(
      await submit({ name: "Rina Hartono", email: "rina@example.com", volume: "1-5" }),
    ).toEqual({ status: "success", firstName: "Rina" });
  });

  it("rejects what the browser should have caught and keeps the answers", async () => {
    const answers = { name: "Rina", email: "rina", volume: "1-5" };
    expect(await submit(answers)).toEqual({
      status: "invalid",
      invalidFields: ["email"],
      answers,
    });
  });

  it("does not fail when fields are missing", async () => {
    expect(await submit({})).toMatchObject({
      status: "invalid",
      invalidFields: ["name", "email", "volume"],
    });
  });

  it("gives a bot that fills the hidden field the normal answer", async () => {
    expect(await submit({ name: "Bot", website: "https://example.com" })).toEqual({
      status: "success",
      firstName: "Bot",
    });
  });
});
