function formatEventDate(date: string): string {
  return new Intl.DateTimeFormat("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: eventConfig.timezone || "Africa/Dakar",
  }).format(new Date(`${date}T12:00:00Z`));
}

import { eventConfig } from "@/data/event";
import type { Exhibitor, Product } from "@/data/event";

export function formatPrice(price: number): string {
  return `${new Intl.NumberFormat("fr-FR").format(price)} FCFA`;
}

export function contactUrl(contact: string, productName: string): string {
  if (/^[+\d\s()-]+$/u.test(contact)) {
    return `https://wa.me/${contact.replaceAll(/\D/gu, "")}?text=${encodeURIComponent(`Bonjour, je souhaite me renseigner sur le produit « ${productName} » présenté à Djoloff Expo.`)}`;
  }
  return contact;
}

export function filterExhibitors(
  exhibitors: Array<Exhibitor>,
  products: Array<Product>,
  search: string,
  category: string,
): Array<Exhibitor> {
  const normalized = search.toLocaleLowerCase("fr").trim();
  return exhibitors.filter(
    (exhibitor) =>
      (category === "Toutes" || exhibitor.category === category) &&
      (exhibitor.name.toLocaleLowerCase("fr").includes(normalized) ||
        products.some(
          (product) =>
            product.exhibitorId === exhibitor.id &&
            product.name.toLocaleLowerCase("fr").includes(normalized),
        )),
  );
}

export function canAddCalendar(config: typeof eventConfig): boolean {
  return (
    config.startDate !== "" &&
    config.startTime !== "" &&
    config.endTime !== "" &&
    config.timezone !== ""
  );
}

function escapeCalendar(value: string): string {
  return value
    .replaceAll("\\", String.raw`\\`)
    .replaceAll("\n", String.raw`\n`)
    .replaceAll(",", String.raw`\,`)
    .replaceAll(";", String.raw`\;`);
}

export function calendarContent(config: typeof eventConfig): string {
  const start = `${config.startDate.replaceAll("-", "")}T${config.startTime.replace(":", "")}00`;
  const end = `${(config.endDate || config.startDate).replaceAll("-", "")}T${config.endTime.replace(":", "")}00`;
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Djoloff Relax//Djoloff Expo//FR",
    "BEGIN:VEVENT",
    `UID:djoloff-expo-${config.startDate}@djoloff-relax`,
    `DTSTAMP:${new Date()
      .toISOString()
      .replaceAll(/[-:]/gu, "")
      .replace(/\.\d{3}/u, "")}`,
    `DTSTART;TZID=${config.timezone}:${start}`,
    `DTEND;TZID=${config.timezone}:${end}`,
    `SUMMARY:${escapeCalendar(config.name)}`,
    `LOCATION:${escapeCalendar([config.venue, config.address, config.city].filter((value) => value !== "").join(", "))}`,
    ...(config.publicUrl === "" ? [] : [`URL:${config.publicUrl}`]),
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}

export function dateLabel(): string {
  if (eventConfig.startDate === "") {
    return "À annoncer";
  }
  return eventConfig.endDate !== "" && eventConfig.endDate !== eventConfig.startDate
    ? `${formatEventDate(eventConfig.startDate)} — ${formatEventDate(eventConfig.endDate)}`
    : formatEventDate(eventConfig.startDate);
}
