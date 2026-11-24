"use client";

import { useId, useState } from "react";
import { evaluationTargetOptions } from "@/lib/forms-schema";
import { trackFormSubmitted } from "@/lib/analytics";

type Status = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const nameId = useId();
  const emailId = useId();
  const orgId = useId();
  const whatId = useId();
  const notesId = useId();

  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setErrorMessage(null);

    const form = event.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch("/api/forms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "contact",
          name: data.get("name"),
          email: data.get("email"),
          company: data.get("company"),
          evaluationTarget: data.get("evaluationTarget"),
          notes: data.get("notes"),
        }),
      });

      if (!res.ok) {
        const payload = await res.json().catch(() => null);
        throw new Error(payload?.error ?? "Something went wrong. Please try again.");
      }

      trackFormSubmitted("contact");
      setStatus("success");
      form.reset();
    } catch (error) {
      setStatus("error");
      setErrorMessage(error instanceof Error ? error.message : "Something went wrong.");
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="flex w-full min-w-0 flex-1 lg:basis-[460px] flex-col gap-3 rounded-panel border border-border bg-surface p-8"
      >
        <h3 className="text-xl font-semibold">Thanks — we got it.</h3>
        <p className="text-base leading-[1.6] text-body-muted">
          We&rsquo;ll reply with what we can test and how long it takes.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full min-w-0 flex-1 lg:basis-[460px] flex-col gap-[18px] rounded-panel border border-border bg-surface p-8"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor={nameId} className="text-sm font-semibold">
            Name
          </label>
          <input
            id={nameId}
            name="name"
            type="text"
            autoComplete="name"
            required
            className="rounded-control border border-input-border bg-surface px-3.5 py-3 text-base"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor={emailId} className="text-sm font-semibold">
            Work email
          </label>
          <input
            id={emailId}
            name="email"
            type="email"
            autoComplete="email"
            required
            className="rounded-control border border-input-border bg-surface px-3.5 py-3 text-base"
          />
        </div>
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor={orgId} className="text-sm font-semibold">
          Company or organization
        </label>
        <input
          id={orgId}
          name="company"
          type="text"
          autoComplete="organization"
          required
          className="rounded-control border border-input-border bg-surface px-3.5 py-3 text-base"
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor={whatId} className="text-sm font-semibold">
          What are you evaluating?
        </label>
        <select
          id={whatId}
          name="evaluationTarget"
          required
          defaultValue={evaluationTargetOptions[0]}
          className="rounded-control border border-input-border bg-surface px-3.5 py-3 text-base"
        >
          {evaluationTargetOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor={notesId} className="text-sm font-semibold">
          Anything we should know? <span className="font-normal text-label-muted">(optional)</span>
        </label>
        <textarea
          id={notesId}
          name="notes"
          rows={3}
          className="resize-y rounded-control border border-input-border bg-surface px-3.5 py-3 text-base"
        />
      </div>
      <button
        type="submit"
        disabled={status === "submitting"}
        className="rounded-control bg-accent px-[22px] py-[15px] text-base font-semibold text-white disabled:opacity-60"
      >
        {status === "submitting" ? "Sending…" : "Request an evaluation"}
      </button>
      {status === "error" && errorMessage ? (
        <p role="alert" className="text-sm text-red-700">
          {errorMessage}
        </p>
      ) : null}
      <p className="text-[13px] text-label-muted">
        We never train on your data. <a href="/privacy">How we handle it</a>
      </p>
    </form>
  );
}
