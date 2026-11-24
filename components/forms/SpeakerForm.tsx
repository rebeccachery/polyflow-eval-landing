"use client";

import { useId, useState } from "react";
import { speakerInterestOptions } from "@/lib/forms-schema";
import { trackFormSubmitted } from "@/lib/analytics";

type Status = "idle" | "submitting" | "success" | "error";

export function SpeakerForm() {
  const nameId = useId();
  const emailId = useId();
  const locationId = useId();
  const interestId = useId();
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
          type: "speaker",
          name: data.get("name"),
          email: data.get("email"),
          location: data.get("location"),
          interest: data.get("interest"),
          notes: data.get("notes"),
        }),
      });

      if (!res.ok) {
        const payload = await res.json().catch(() => null);
        throw new Error(payload?.error ?? "Something went wrong. Please try again.");
      }

      trackFormSubmitted("speaker");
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
        className="flex w-full flex-col gap-3 rounded-panel border border-border bg-surface p-8"
      >
        <h3 className="text-xl font-semibold">Thanks for signing up.</h3>
        <p className="text-base leading-[1.6] text-body-muted">
          We&rsquo;ll reach out if there&rsquo;s a fit for upcoming recording or review work.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full flex-col gap-[18px] rounded-panel border border-border bg-surface p-8"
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
            Email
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
        <label htmlFor={locationId} className="text-sm font-semibold">
          City or region
        </label>
        <input
          id={locationId}
          name="location"
          type="text"
          autoComplete="address-level2"
          required
          className="rounded-control border border-input-border bg-surface px-3.5 py-3 text-base"
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor={interestId} className="text-sm font-semibold">
          What are you interested in?
        </label>
        <select
          id={interestId}
          name="interest"
          required
          defaultValue={speakerInterestOptions[0]}
          className="rounded-control border border-input-border bg-surface px-3.5 py-3 text-base"
        >
          {speakerInterestOptions.map((option) => (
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
        {status === "submitting" ? "Sending…" : "Sign up"}
      </button>
      {status === "error" && errorMessage ? (
        <p role="alert" className="text-sm text-red-700">
          {errorMessage}
        </p>
      ) : null}
    </form>
  );
}
