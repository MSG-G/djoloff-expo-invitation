import { createServerFn } from "@tanstack/react-start";
import { rsvpSchema } from "@/lib/rsvp";

function rsvpConfig(): { endpoint: string; secret: string } | null {
  const endpoint = process.env["RSVP_SCRIPT_URL"]?.trim();
  const secret = process.env["RSVP_SCRIPT_SECRET"]?.trim();
  if (endpoint === undefined || endpoint === "" || secret === undefined || secret === "") {
    return null;
  }
  return { endpoint, secret };
}

export const isRsvpConfigured = createServerFn({ method: "GET" }).handler(
  (): boolean => rsvpConfig() !== null,
);

export const submitRsvp = createServerFn({ method: "POST" })
  .validator(rsvpSchema)
  .handler(async ({ data }): Promise<boolean> => {
    const config = rsvpConfig();
    if (config === null) {
      return false;
    }
    const { endpoint, secret } = config;

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, secret }),
        signal: AbortSignal.timeout(15_000),
      });
      const result = await response.text();
      return response.ok && result.trim() === '{"saved":true}';
    } catch {
      return false;
    }
  });
