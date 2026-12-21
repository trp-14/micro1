import { describe, expect, it } from "vitest";
import { checkDemoRequest } from "@/lib/checkDemoRequest";

const valid = { name: "Rina Hartono", email: "rina@example.com", volume: "6-20" };

describe("checkDemoRequest", () => {
  it("accepts a complete request and trims spaces", () => {
    expect(
      checkDemoRequest({ ...valid, name: " Rina Hartono ", email: " rina@example.com " }),
    ).toEqual({ data: valid });
  });

  it("names every field that needs attention, in order", () => {
    expect(checkDemoRequest({ name: "  ", email: "", volume: "1-5" })).toEqual({
      invalidFields: ["name", "email"],
    });
  });

  it.each(["rina", "rina@", "rina@example", "@example.com", "ri na@example.com"])(
    "rejects the email %s",
    (email) => {
      expect(checkDemoRequest({ ...valid, email })).toEqual({ invalidFields: ["email"] });
    },
  );

  it("rejects answers the form cannot produce", () => {
    expect(checkDemoRequest({ ...valid, volume: "900" }).invalidFields).toEqual([
      "volume",
    ]);
    expect(checkDemoRequest({ ...valid, name: "a".repeat(101) }).invalidFields).toEqual([
      "name",
    ]);
    expect(
      checkDemoRequest({ ...valid, email: `${"a".repeat(250)}@example.com` })
        .invalidFields,
    ).toEqual(["email"]);
  });
});
