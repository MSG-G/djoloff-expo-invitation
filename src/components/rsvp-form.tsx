import { useState } from "react";
import type { ReactElement, SubmitEvent } from "react";
import { Button } from "@/components/ui/button";
import { maxCompanions, rsvpDays, rsvpSchema } from "@/lib/rsvp";
import { submitRsvp } from "@/lib/submit-rsvp";

const companions = Array.from({ length: maxCompanions + 1 }, (_, index) => index);

export function RsvpForm({
  fallbackUrl,
  onConfirmed,
}: {
  fallbackUrl: string;
  onConfirmed: () => void;
}): ReactElement {
  const [status, setStatus] = useState<"idle" | "sending" | "name" | "days" | "error">("idle");

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    if (status === "sending") {
      return;
    }
    const form = new FormData(event.currentTarget);
    const name = rsvpSchema.shape.name.safeParse(form.get("name"));
    if (!name.success) {
      setStatus("name");
      return;
    }
    const days = form.getAll("days");
    if (days.length === 0) {
      setStatus("days");
      return;
    }
    setStatus("sending");
    try {
      const saved = await submitRsvp({
        data: {
          name: name.data,
          days: days.filter((day) => day === "16" || day === "17" || day === "18" || day === "19"),
          companions: Number(form.get("companions")),
        },
      });
      if (saved) {
        onConfirmed();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <form
      className="min-w-0 text-left"
      onSubmit={(event) => void handleSubmit(event)}
      aria-busy={status === "sending"}
    >
      <fieldset disabled={status === "sending"} className="space-y-5">
        <label className="block text-sm font-medium">
          Prénom et nom
          {status === "name" && <span role="alert"> — Indiquez votre nom.</span>}
          <input
            name="name"
            autoComplete="name"
            maxLength={160}
            required
            className="mt-2 block w-full rounded-md border border-border bg-background px-3 py-2"
          />
        </label>
        <fieldset
          className="space-y-2"
          aria-describedby={status === "days" ? "rsvp-days-error" : undefined}
        >
          <legend className="mb-2 text-sm font-medium">
            À quels moments serez-vous présent(e) ?
          </legend>
          {rsvpDays.map(({ value, label }) => (
            <label key={value} className="flex min-h-9 items-start gap-3 text-sm">
              <input
                type="checkbox"
                name="days"
                value={value}
                className="mt-1 size-4 shrink-0 accent-current"
              />
              {label}
            </label>
          ))}
          {status === "days" && (
            <p id="rsvp-days-error" role="alert" className="text-sm">
              Choisissez au moins une date.
            </p>
          )}
        </fieldset>
        <label className="block text-sm font-medium">
          Combien de personnes vous accompagneront ?
          <select
            name="companions"
            defaultValue=""
            required
            className="mt-2 block w-full rounded-md border border-border bg-background px-3 py-2"
          >
            <option value="" disabled>
              Sélectionnez un nombre
            </option>
            {companions.map((count) => (
              <option value={count} key={count}>
                {count === 0 ? "0 — Je viendrai seul(e)" : count}
              </option>
            ))}
          </select>
        </label>
        <Button type="submit" className="w-full">
          {status === "sending" ? "Enregistrement…" : "Confirmer ma présence"}
        </Button>
      </fieldset>
      {status === "error" && (
        <p role="alert" className="mt-4 text-sm">
          Nous n’avons pas pu vérifier l’enregistrement de votre réponse.
          {fallbackUrl !== "" && (
            <>
              {" "}
              <a href={fallbackUrl} target="_blank" rel="noopener noreferrer" className="underline">
                Ouvrir le formulaire Google
              </a>
            </>
          )}
        </p>
      )}
    </form>
  );
}
