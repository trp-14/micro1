"use client";

import { useActionState, useState, type FormEvent } from "react";
import { useForm, type Resolver } from "react-hook-form";
import { requestDemo } from "@/app/[lang]/demo/actions";
import { Button } from "@/components/ui/Button";
import { SelectField, TextField } from "@/components/ui/Field";
import { Heading } from "@/components/ui/Heading";
import type { DemoContent } from "@/content/demo";
import {
  honeypotField,
  paymentVolumes,
  type DemoField,
  type DemoRequest,
  type DemoResult,
} from "@/lib/demoRequest";

/** Long enough to read "Sending your request", so the panel does not flicker on a fast connection. */
const shortestSendingTime = 800;

type View = "form" | "sending" | "failed" | "success";

/** Zod is only needed once somebody uses the form, so it stays out of the first load. */
const loadChecks = () => import("@/lib/checkDemoRequest");

const checkAnswers: Resolver<DemoRequest> = async (answers) => {
  const { checkDemoRequest } = await loadChecks();
  const { data, invalidFields } = checkDemoRequest(answers);
  if (data) return { values: data, errors: {} };
  return {
    values: {},
    errors: Object.fromEntries(
      invalidFields.map((field) => [field, { type: "invalid" }]),
    ),
  };
};

/**
 * The demo form and its five states. Before JavaScript loads, or without it, the form
 * posts to the server and `firstResult` holds the answer.
 */
export function DemoRequestPanel({ content }: { content: DemoContent }) {
  const [firstResult, postForm] = useActionState(requestDemo, { status: "idle" });
  const [attempt, setAttempt] = useState(0);

  return (
    <DemoAttempt
      // A new key starts over with an empty form.
      key={attempt}
      content={content}
      firstResult={attempt === 0 ? firstResult : { status: "idle" }}
      postForm={postForm}
      isRestart={attempt > 0}
      onRestart={() => setAttempt(attempt + 1)}
    />
  );
}

/** One pass through the form, starting from what the server already answered. */
export function DemoAttempt({
  content,
  firstResult,
  postForm,
  isRestart,
  onRestart,
}: {
  content: DemoContent;
  firstResult: DemoResult;
  postForm: (formData: FormData) => void;
  isRestart: boolean;
  onRestart: () => void;
}) {
  const { form } = content;
  const posted = firstResult.status === "invalid" ? firstResult : undefined;
  const [view, setView] = useState<View>(
    firstResult.status === "success" ? "success" : "form",
  );
  const [firstName, setFirstName] = useState(
    firstResult.status === "success" ? firstResult.firstName : "",
  );
  // No default values here: the fields keep anything typed before JavaScript loaded.
  const { register, handleSubmit, formState } = useForm<DemoRequest>({
    resolver: checkAnswers,
  });

  function hasError(field: DemoField) {
    return formState.isSubmitted
      ? Boolean(formState.errors[field])
      : Boolean(posted?.invalidFields.includes(field));
  }

  async function send(formData: FormData) {
    setView("sending");
    try {
      const [result] = await Promise.all([
        requestDemo({ status: "idle" }, formData),
        new Promise((resolve) => setTimeout(resolve, shortestSendingTime)),
      ]);
      if (result.status !== "success") throw new Error("The server refused the request");
      setFirstName(result.firstName);
      setView("success");
    } catch {
      setView("failed");
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    const formData = new FormData(event.currentTarget);
    // Fails only if the checks could not load, for example when the visitor is offline.
    handleSubmit(() => send(formData))(event).catch(() => setView("failed"));
  }

  if (view === "sending") {
    return (
      <div ref={focus} tabIndex={-1} role="status" className="pt-40 outline-none">
        <div className="@container h-1.5 rounded-[3px] bg-water">
          <div className="h-1.5 w-12 animate-sail rounded-[3px] bg-route" />
        </div>
        <p className="mt-6 text-item leading-[1.55] font-semibold">{content.sending}</p>
      </div>
    );
  }

  if (view === "success") {
    return (
      <div
        ref={focus}
        tabIndex={-1}
        role="status"
        className="animate-settle pt-18 outline-none"
      >
        <svg width="72" height="72" viewBox="0 0 72 72" fill="none" aria-hidden="true">
          <circle cx="36" cy="36" r="36" className="fill-route" />
          <path
            d="M21 37l10 10 20-22"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="stroke-white"
          />
        </svg>
        <Heading level={2} size="success" className="mt-[37px] wrap-anywhere">
          {content.success.heading} {firstName}
        </Heading>
        <p className="mt-4">{content.success.text}</p>
        <div className="mt-7 noscript:hidden">
          <Button variant="outline" size="medium" onClick={onRestart}>
            {content.success.restart}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      action={postForm}
      onSubmit={submit}
      onFocus={() => loadChecks().catch(() => {})}
      noValidate
      className="grid gap-[22px]"
    >
      <Heading level={2} size="form">
        {form.heading}
      </Heading>
      {view === "failed" && (
        <p
          role="alert"
          className="rounded-panel bg-error-surface px-4 py-3.5 font-medium text-error-ink"
        >
          {form.failed}
        </p>
      )}
      <TextField
        id="name"
        type="text"
        label={form.name.label}
        error={hasError("name") ? form.name.error : undefined}
        autoComplete="name"
        maxLength={100}
        required
        defaultValue={posted?.answers.name}
        autoFocus={isRestart && view === "form"}
        {...register("name")}
      />
      <TextField
        id="email"
        type="email"
        label={form.email.label}
        error={hasError("email") ? form.email.error : undefined}
        autoComplete="email"
        maxLength={254}
        required
        defaultValue={posted?.answers.email}
        {...register("email")}
      />
      <SelectField
        id="volume"
        label={form.volume.label}
        defaultValue={posted?.answers.volume}
        {...register("volume")}
      >
        {paymentVolumes.map((volume) => (
          <option key={volume} value={volume}>
            {form.volume.options[volume]}
          </option>
        ))}
      </SelectField>
      <div className="sr-only" aria-hidden="true">
        <label htmlFor={honeypotField}>{form.honeypot}</label>
        <input
          id={honeypotField}
          name={honeypotField}
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>
      <Button type="submit" size="field" autoFocus={view === "failed"}>
        {form.submit}
      </Button>
      <p className="text-small text-muted">{form.privacy}</p>
    </form>
  );
}

/** Moves focus to a new state, so keyboard and screen reader users are not left on a removed button. */
function focus(element: HTMLElement | null) {
  element?.focus();
}
