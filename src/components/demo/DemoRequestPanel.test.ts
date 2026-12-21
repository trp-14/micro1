import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { demoContent } from "@/content/demo";
import type { DemoResult } from "@/lib/demoRequest";
import { DemoAttempt } from "./DemoRequestPanel";

/** The HTML a visitor without JavaScript gets back after posting the form. */
function renderAnswer(firstResult: DemoResult) {
  return renderToStaticMarkup(
    createElement(DemoAttempt, {
      content: demoContent.en,
      firstResult,
      postForm: () => {},
      isRestart: false,
      onRestart: () => {},
    }),
  );
}

describe("the demo form without JavaScript", () => {
  it("shows only the errors the server found, with the answers filled in", () => {
    const html = renderAnswer({
      status: "invalid",
      invalidFields: ["email"],
      answers: { name: "Rina Hartono", email: "rina", volume: "6-20" },
    });

    expect(html).toContain('id="email-error"');
    expect(html).not.toContain('id="name-error"');
    expect(html).toContain('value="Rina Hartono"');
    expect(html).toContain('value="rina"');
    expect(html).toContain('<option value="6-20" selected="">');
  });

  it("confirms a valid request", () => {
    const html = renderAnswer({ status: "success", firstName: "Rina" });
    expect(html).toContain("Demo requested, Rina");
    expect(html).toContain("nothing was sent");
    expect(html).not.toContain("<form");
  });
});
