import { describe, expect, it } from "vitest";
import { eventConfig } from "@/data/event";
import { demoExhibitors, demoProducts } from "@/data/demo";
import {
  calendarContent,
  canAddCalendar,
  contactUrl,
  dateLabel,
  filterExhibitors,
  formatPrice,
} from "@/lib/event-helpers";

describe("Invitation rules", () => {
  it("shows the confirmed four-day date range", () => {
    expect(dateLabel()).toContain("19 décembre 2026");
    expect(eventConfig.startDate).toBe("2026-12-16");
  });
  it("requires complete date, hours and timezone for a calendar", () => {
    const complete = {
      ...eventConfig,
      startDate: "2027-01-10",
      startTime: "10:00",
      endTime: "18:00",
    };
    expect(canAddCalendar(eventConfig)).toBe(false);
    expect(canAddCalendar(complete)).toBe(true);
    expect(canAddCalendar({ ...complete, timezone: "" })).toBe(false);
    expect(canAddCalendar({ ...complete, startTime: "" })).toBe(false);
    expect(canAddCalendar({ ...complete, endTime: "" })).toBe(false);
  });
  it("includes Africa/Dakar, the venue and the official invitation in the calendar", () => {
    const content = calendarContent({
      ...eventConfig,
      startDate: "2027-01-10",
      startTime: "10:00",
      endTime: "18:00",
      venue: "Lieu de test",
      publicUrl: "https://example.com/invitation",
    });
    expect(content).toContain("DTSTART;TZID=Africa/Dakar:20270110T100000");
    expect(content).toContain("LOCATION:Lieu de test");
    expect(content).toContain("URL:https://example.com/invitation");
  });
  it("finds an exhibitor through only its associated products", () => {
    expect(
      filterExhibitors(demoExhibitors, demoProducts, "Collection Terre", "Toutes").map(
        (exhibitor) => exhibitor.id,
      ),
    ).toEqual(["demo-teranga"]);
    expect(filterExhibitors(demoExhibitors, demoProducts, "Collection Terre", "Bien-être")).toEqual(
      [],
    );
  });
  it("prepares a WhatsApp message naming the product without sending it", () => {
    const url = new URL(contactUrl("+221 77 000 00 00", "Collection Terre"));
    expect(url.hostname).toBe("wa.me");
    expect(url.pathname).toBe("/221770000000");
    expect(url.searchParams.get("text")).toContain("Collection Terre");
  });
  it("formats a provided price in FCFA, including a zero price", () => {
    expect(formatPrice(0)).toBe("0 FCFA");
    expect(formatPrice(15_000).replaceAll(/\s/gu, " ")).toBe("15 000 FCFA");
  });
  it("links to the supplied Google Form without embedding it", () => {
    expect(eventConfig.googleFormEmbedUrl).toBe("");
    expect(eventConfig.googleFormPublicUrl).toBe(
      "https://docs.google.com/forms/d/e/1FAIpQLSdwnuYHzswqgbvEDdznMdCDEnRu2Moo-o8c2u0GxF3vbUNcTg/viewform?usp=publish-editor",
    );
  });
});
