import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  Clock3,
  Flower2,
  MapPin,
  Menu,
  Search,
  Share2,
  X,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { InvitationEntrance } from "@/components/invitation-entrance";
import { RsvpSuccess } from "@/components/rsvp-success";
import { RsvpForm } from "@/components/rsvp-form";
import { ProductCard } from "@/components/product-card";
import { eventConfig, officialExhibitors, officialProducts } from "@/data/event";
import { calendarContent, canAddCalendar, dateLabel, filterExhibitors } from "@/lib/event-helpers";

import { isRsvpConfigured } from "@/lib/submit-rsvp";

const socialIcons = {
  TikTok: (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="size-5">
      <path d="M16.6 2c.3 2.6 1.8 4.2 4.4 4.4v3.1a8 8 0 0 1-4.4-1.4v7.4a6.5 6.5 0 1 1-6.5-6.5c.4 0 .8 0 1.2.1v3.2a3.4 3.4 0 1 0 2.2 3.2V2z" />
    </svg>
  ),
  Instagram: (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className="size-5"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  ),
  Facebook: (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="size-5">
      <path d="M14 22v-9h3l.5-3.5H14V7.3c0-1 .3-1.8 1.8-1.8H18V2.4c-.5-.1-1.5-.4-3-.4-2.9 0-5 1.8-5 5.1v2.4H7V13h3v9z" />
    </svg>
  ),
};

const products = officialProducts;
const exhibitors = officialExhibitors;
const brandProducts = products.filter((product) => product.exhibitorId === undefined);
const categories = ["Toutes", ...new Set(exhibitors.map((exhibitor) => exhibitor.category))];
const navigation = [
  { href: "#evenement", label: "L’événement" },
  { href: "#produits", label: "Produits" },
  { href: "#exposants", label: "Exposants" },
  { href: "#infos", label: "Infos pratiques" },
];

export const Route = createFileRoute("/")({
  loader: () => isRsvpConfigured(),
  head: () => ({
    meta: [
      { title: "Djoloff Expo — Invitation d’honneur" },
      {
        name: "description",
        content:
          "Djoloff Relax vous convie à Djoloff Expo. Découvrez nos produits, rencontrez les exposants et confirmez votre présence.",
      },
      { property: "og:title", content: "Djoloff Expo — Invitation d’honneur" },
      {
        property: "og:description",
        content:
          "Une rencontre autour des produits, des savoir-faire et de l’univers Djoloff Relax.",
      },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "fr_SN" },
      { property: "og:url", content: eventConfig.publicUrl },
      { name: "twitter:card", content: "summary_large_image" },
      ...(eventConfig.shareImage.startsWith("https://")
        ? [
            { property: "og:image", content: eventConfig.shareImage },
            { property: "og:image:alt", content: "Logo de Djoloff Expo" },
            { name: "twitter:image", content: eventConfig.shareImage },
          ]
        : []),
    ],
  }),
  component: Index,
});

function downloadCalendar(): void {
  if (!canAddCalendar(eventConfig)) {
    return;
  }
  const url = URL.createObjectURL(
    new Blob([calendarContent(eventConfig)], { type: "text/calendar;charset=utf-8" }),
  );
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "djoloff-expo.ics";
  anchor.click();
  window.setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 1000);
}

function Index() {
  const rsvpConfigured = Route.useLoaderData();
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Toutes");
  const [shareStatus, setShareStatus] = useState("");
  const [showSticky, setShowSticky] = useState(false);
  const [rsvpOpen, setRsvpOpen] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [entered, setEntered] = useState(false);
  const [websiteNotice, setWebsiteNotice] = useState(false);
  const redirectToProducts = useRef(false);
  const productsHeading = useRef<HTMLHeadingElement>(null);
  const invitationTitle = useRef<HTMLHeadingElement>(null);
  const heroButton = useRef<HTMLButtonElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const rsvpTrigger = useRef<HTMLButtonElement>(null);
  const filteredExhibitors = filterExhibitors(exhibitors, products, search, category);

  useEffect(() => {
    if (!entered) {
      return () => {};
    }
    const show = window.setTimeout(() => {
      setWebsiteNotice(true);
    }, 1200);
    const hide = window.setTimeout(() => {
      setWebsiteNotice(false);
    }, 11_200);
    return () => {
      window.clearTimeout(show);
      window.clearTimeout(hide);
    };
  }, [entered]);

  function openRsvp(event: MouseEvent<HTMLButtonElement>): void {
    rsvpTrigger.current = event.currentTarget;
    setMenuOpen(false);
    setRsvpOpen(true);
  }

  function enterInvitation(): void {
    setEntered(true);
    const anchor = window.location.hash.slice(1);
    if (anchor === "rsvp" && !confirmed) {
      setRsvpOpen(true);
      return;
    }

    requestAnimationFrame(() => {
      invitationTitle.current?.focus({ preventScroll: true });
      if (anchor !== "") {
        document.querySelector(`#${CSS.escape(anchor)}`)?.scrollIntoView();
      }
    });
  }

  const viewProducts = useCallback((): void => {
    redirectToProducts.current = true;
    window.history.replaceState(window.history.state, "", "#produits");
    setRsvpOpen(false);
  }, []);

  function confirmPresence(): void {
    setConfirmed(true);
    try {
      localStorage.setItem("djoloff-expo-2026-rsvp:v1", "yes");
    } catch {
      // Keep the confirmation visible for this page view.
    }
  }

  useEffect(() => {
    const hero = heroButton.current;
    if (hero === null) {
      return () => {};
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry !== undefined) {
        setShowSticky(!entry.isIntersecting);
      }
    });
    observer.observe(hero);
    return () => {
      observer.disconnect();
    };
  }, [confirmed]);

  useEffect(() => {
    let saved = false;
    try {
      saved = localStorage.getItem("djoloff-expo-2026-rsvp:v1") === "yes";
    } catch {
      // Browser storage is optional.
    }
    setConfirmed(saved);
  }, []);

  useEffect(() => {
    if (shareStatus === "") {
      return () => {};
    }
    const timer = window.setTimeout(() => {
      setShareStatus("");
    }, 3500);
    return () => {
      window.clearTimeout(timer);
    };
  }, [shareStatus]);

  async function shareInvitation(): Promise<void> {
    const url =
      eventConfig.publicUrl || (window.location.href.split("#")[0] ?? window.location.href);
    try {
      if (navigator.share === undefined) {
        await navigator.clipboard.writeText(url);
        setShareStatus("Lien copié");
      } else {
        await navigator.share({
          title: "Djoloff Expo — Invitation d’honneur",
          text: "Une invitation de Djoloff Relax",
          url,
        });
      }
    } catch {
      setShareStatus("Partage annulé ou indisponible");
    }
  }

  return (
    <>
      {!entered && <InvitationEntrance onOpen={enterInvitation} />}
      <div className="invitation-site" inert={!entered}>
        <header className="site-header">
          <div className="page-width flex h-full items-center justify-between gap-5">
            <a
              href="#"
              aria-label="Djoloff Relax — accueil"
              className="brand flex items-center gap-2.5 text-primary"
            >
              {eventConfig.logo === "" ? (
                <>
                  <Flower2 className="size-7 stroke-[1.2]" />
                  Djoloff Relax<span className="text-brand-accent">.</span>
                </>
              ) : (
                <img
                  src={eventConfig.logo}
                  alt="Djoloff Expo"
                  className="brand-logo"
                  width={1280}
                  height={1280}
                  decoding="async"
                />
              )}
            </a>
            <nav aria-label="Navigation principale" className="hidden items-center gap-7 md:flex">
              {navigation.map((item) => (
                <a className="nav-link" key={item.href} href={item.href}>
                  {item.label}
                </a>
              ))}
            </nav>
            {!confirmed && (
              <Button
                onClick={openRsvp}
                aria-haspopup="dialog"
                className="hidden h-10 text-xs md:inline-flex"
              >
                Confirmer ma présence <ArrowUpRight />
              </Button>
            )}
            <Button
              ref={menuButton}
              variant="ghost"
              size="icon"
              className="md:hidden"
              aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => {
                setMenuOpen(!menuOpen);
              }}
            >
              {menuOpen ? <X /> : <Menu />}
            </Button>
          </div>
          {menuOpen && (
            <nav
              id="mobile-navigation"
              aria-label="Navigation mobile"
              className="mobile-menu flex flex-col gap-1 md:hidden"
            >
              {navigation.map((item) => (
                <a
                  className="nav-link py-3"
                  key={item.href}
                  href={item.href}
                  onClick={() => {
                    setMenuOpen(false);
                  }}
                >
                  {item.label}
                </a>
              ))}
              {!confirmed && (
                <Button onClick={openRsvp} aria-haspopup="dialog" className="mt-2">
                  Confirmer ma présence <ArrowUpRight />
                </Button>
              )}
            </nav>
          )}
        </header>

        <main>
          <section className="invitation page-width" aria-labelledby="invitation-title">
            <div className="invitation-frame">
              <div className="invitation-main">
                <div className="reveal">
                  <p className="eyebrow text-brand-accent">Invitation d’honneur</p>
                  <h1
                    id="invitation-title"
                    ref={invitationTitle}
                    tabIndex={-1}
                    className="invitation-title"
                  >
                    Djoloff Expo
                  </h1>
                  <p className="invitation-edition">2ᵉ édition · 2026</p>
                </div>
                <div className="reveal reveal-later">
                  <p className="invitation-copy">
                    Djoloff Relax a le plaisir de vous convier à quatre jours d’exposition pour
                    découvrir ses créations, rencontrer les exposants et célébrer 20 ans de
                    savoir-faire sénégalais.
                  </p>
                  {confirmed ? (
                    <p className="text-sm font-semibold text-primary">
                      <Check className="mr-2 inline size-4" /> Présence confirmée
                    </p>
                  ) : (
                    <Button
                      ref={heroButton}
                      onClick={openRsvp}
                      aria-haspopup="dialog"
                      className="h-12 px-7 text-sm"
                    >
                      Confirmer ma présence <ArrowUpRight />
                    </Button>
                  )}
                  <a href="#evenement" className="invitation-more">
                    Découvrir l’événement <ArrowDown className="size-3.5" />
                  </a>
                </div>
              </div>
              <div className="invitation-sidebar">
                <figure className="invitation-visual">
                  <img
                    src="/brand/salons-1.webp"
                    alt="Salon Djoloff Relax aux formes arrondies et aux tons chauds"
                    width={1280}
                    height={853}
                    fetchPriority="high"
                  />
                </figure>
                <div className="invitation-schedule">
                  <p className="eyebrow">Dates de l’exposition</p>
                  <p className="invitation-days">16–19</p>
                  <p className="invitation-month">Décembre 2026</p>
                </div>
                <p className="invitation-venue">{eventConfig.venue}</p>
                <div className="invitation-opening">
                  <p className="eyebrow">Cérémonie d’ouverture</p>
                  <p className="invitation-opening-time">Mercredi 16 décembre à 16 h</p>
                  <p>Suivie d’un cocktail</p>
                </div>
              </div>
            </div>
          </section>

          <section id="evenement" className="section-band bg-surface" aria-labelledby="event-title">
            <div className="page-width">
              <div className="event-overview">
                <div>
                  <h2 id="event-title" className="section-title">
                    Au programme
                  </h2>
                  <p className="section-copy mt-4 max-w-xl">
                    Djoloff Expo réunit les collections de Djoloff Relax et les créations des
                    exposants, du 16 au 19 décembre 2026 à Dakar.
                  </p>
                </div>
                <a href="#infos" className="event-location">
                  <MapPin aria-hidden="true" />
                  <span>
                    <span className="block font-semibold">Infos pratiques et itinéraire</span>
                    <span className="block text-sm text-muted-foreground">{eventConfig.venue}</span>
                  </span>
                </a>
              </div>
              {eventConfig.program.length > 0 && (
                <ol className="event-schedule">
                  {eventConfig.program.map((activity) => (
                    <li key={activity.day} className="event-slot scroll-reveal">
                      <p className="event-slot-date">
                        <CalendarDays aria-hidden="true" />
                        <span>{activity.day}</span>
                        {activity.time !== "" && (
                          <span className="event-slot-time">{activity.time}</span>
                        )}
                      </p>
                      <h3>{activity.title}</h3>
                      <p className="event-slot-description">{activity.description}</p>
                    </li>
                  ))}
                </ol>
              )}
            </div>
          </section>

          <section id="produits" className="section-band">
            <div className="page-width">
              <div className="flex flex-wrap items-end justify-between gap-5">
                <div>
                  <p className="eyebrow mb-4 text-brand-accent">Notre univers</p>
                  <h2 ref={productsHeading} tabIndex={-1} className="section-title">
                    Produits Djoloff Relax
                  </h2>
                  <p className="section-copy mt-4">
                    Des pièces à découvrir, des détails à apprécier.
                  </p>
                </div>
              </div>
              {brandProducts.length > 0 ? (
                <div className="mt-9 grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                  {brandProducts.map((product) => (
                    <div key={product.id} className="scroll-reveal">
                      <ProductCard product={product} demo={product.id.startsWith("demo-")} />
                    </div>
                  ))}
                </div>
              ) : (
                <p className="section-copy border-t border-border py-10 mt-8">
                  La sélection de produits sera dévoilée prochainement.
                </p>
              )}
            </div>
          </section>

          <section id="exposants" className="section-band bg-surface">
            <div className="page-width">
              <div className="flex flex-wrap items-end justify-between gap-5">
                <div>
                  <p className="eyebrow mb-4 text-brand-accent">Des talents à rencontrer</p>
                  <h2 className="section-title">Les exposants</h2>
                  <p className="section-copy mt-4">
                    Leurs univers, leurs histoires, leurs sélections.
                  </p>
                </div>
              </div>
              {exhibitors.length === 0 ? (
                <p className="section-copy mt-9 border-t border-border py-8">
                  Les exposants seront annoncés prochainement
                </p>
              ) : (
                <>
                  {exhibitors.length > 1 && (
                    <div className="mt-8 flex flex-wrap items-center justify-between gap-5">
                      <div className="relative w-full sm:w-72">
                        <Search className="absolute left-3 top-3.5 size-4 text-muted-foreground" />
                        <input
                          aria-label="Rechercher un exposant ou un produit"
                          type="search"
                          placeholder="Rechercher un exposant, un produit…"
                          value={search}
                          onChange={(event) => {
                            setSearch(event.target.value);
                          }}
                          className="h-11 w-full rounded-md border border-border bg-background pl-10 pr-3 text-xs outline-primary"
                        />
                      </div>
                      <div className="flex flex-wrap gap-1" aria-label="Catégories">
                        {categories.map((item) => (
                          <Button
                            key={item}
                            size="sm"
                            variant={category === item ? "default" : "ghost"}
                            aria-pressed={category === item}
                            onClick={() => {
                              setCategory(item);
                            }}
                          >
                            {item}
                          </Button>
                        ))}
                      </div>
                    </div>
                  )}
                  {filteredExhibitors.length === 0 ? (
                    <div className="py-14 text-center">
                      <p className="section-copy">
                        Aucun exposant ne correspond à votre recherche.
                      </p>
                      <Button
                        variant="outline"
                        className="mt-4"
                        onClick={() => {
                          setCategory("Toutes");
                          setSearch("");
                        }}
                      >
                        Effacer les filtres
                      </Button>
                    </div>
                  ) : (
                    <div className="mt-7 grid gap-5 sm:grid-cols-2">
                      {filteredExhibitors.map((exhibitor) => (
                        <article
                          key={exhibitor.id}
                          className="scroll-reveal rounded-md border border-border bg-background p-6"
                        >
                          <div className="flex items-center gap-4">
                            {exhibitor.image !== undefined && (
                              <img
                                src={exhibitor.image}
                                alt=""
                                loading="lazy"
                                decoding="async"
                                className="h-20 w-24 shrink-0 rounded bg-white object-contain"
                              />
                            )}
                            <div>
                              <h3 className="font-display text-2xl">{exhibitor.name}</h3>
                              <p className="mt-1 text-[10px] uppercase tracking-widest text-muted-foreground">
                                {exhibitor.category}
                              </p>
                            </div>
                          </div>
                          <p className="mt-5 min-h-16 text-[13px] leading-relaxed text-muted-foreground">
                            {exhibitor.description}
                          </p>
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button variant="link" className="mt-4 h-auto px-0 text-xs">
                                Découvrir ses produits <ArrowRight />
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="dialog-panel">
                              <span className="eyebrow text-brand-accent">
                                {exhibitor.category}
                              </span>
                              <DialogTitle className="dialog-title">{exhibitor.name}</DialogTitle>
                              <DialogDescription className="leading-relaxed">
                                {exhibitor.description}
                              </DialogDescription>
                              {exhibitor.contact !== undefined && exhibitor.contact !== "" && (
                                <Button asChild variant="outline">
                                  <a
                                    href={exhibitor.contact}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                  >
                                    Contacter l’exposant <ArrowUpRight />
                                  </a>
                                </Button>
                              )}
                              <div className="mt-3 grid gap-6 sm:grid-cols-2">
                                {products
                                  .filter((product) => product.exhibitorId === exhibitor.id)
                                  .map((product) => (
                                    <ProductCard
                                      key={product.id}
                                      product={product}
                                      exhibitorName={exhibitor.name}
                                      demo={product.id.startsWith("demo-")}
                                    />
                                  ))}
                              </div>
                              {products.filter((product) => product.exhibitorId === exhibitor.id)
                                .length === 0 && (
                                <p className="section-copy">
                                  Les produits de cet exposant seront annoncés prochainement.
                                </p>
                              )}
                            </DialogContent>
                          </Dialog>
                        </article>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          </section>

          <section id="infos" className="section-band">
            <div className="page-width grid gap-10 md:grid-cols-[1fr_1.15fr] md:gap-24">
              <div>
                <p className="eyebrow mb-4 text-brand-accent">Votre venue</p>
                <h2 className="section-title">Infos pratiques</h2>
                <p className="section-copy mt-5">
                  Tous les détails pour nous retrouver.
                  <br />
                  Nous avons hâte de vous accueillir.
                </p>
                <Button
                  variant="outline"
                  className="mt-6 h-11 text-xs"
                  onClick={() => {
                    void shareInvitation();
                  }}
                >
                  {shareStatus === "Lien copié" ? <Check /> : <Share2 />}{" "}
                  {shareStatus || "Partager l’invitation"}
                </Button>
                <span role="status" className="sr-only">
                  {shareStatus}
                </span>
                <img
                  src="/brand/chambre-commerce-dakar.png"
                  alt="Façade de la Chambre de commerce de Dakar"
                  width={1280}
                  height={720}
                  loading="lazy"
                  decoding="async"
                  className="mt-6 h-auto w-full rounded-lg"
                />
              </div>
              <div className="divide-y divide-border">
                {[
                  { icon: CalendarDays, title: "Date", value: dateLabel() },
                  {
                    icon: Clock3,
                    title: "Horaires",
                    value:
                      eventConfig.program
                        .filter((activity) => activity.time !== "")
                        .map((activity) => `${activity.day} : ${activity.time}`)
                        .join("\n") || "À annoncer",
                  },
                  { icon: MapPin, title: "Lieu", value: eventConfig.venue || "À annoncer" },
                ].map((item) => (
                  <div key={item.title} className="flex gap-5 py-5 first:pt-0">
                    <item.icon className="size-5 shrink-0 stroke-[1.4] text-brand-accent" />
                    <div>
                      <h3 className="mb-1 text-xs text-muted-foreground">{item.title}</h3>
                      <p className="text-sm font-medium whitespace-pre-line">{item.value}</p>
                      {item.title === "Lieu" && (
                        <>
                          {eventConfig.address !== "" && (
                            <p className="section-copy mt-1">
                              {eventConfig.address}
                              {eventConfig.city !== "" && `, ${eventConfig.city}`}
                            </p>
                          )}
                          {eventConfig.access !== "" && (
                            <p className="section-copy mt-2">{eventConfig.access}</p>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                ))}
                <div className="flex flex-wrap gap-3 pt-5">
                  {eventConfig.mapsUrl !== "" && (
                    <Button asChild variant="outline">
                      <a href={eventConfig.mapsUrl} target="_blank" rel="noopener noreferrer">
                        <MapPin />
                        Itinéraire
                      </a>
                    </Button>
                  )}
                  {canAddCalendar(eventConfig) && (
                    <Button variant="outline" onClick={downloadCalendar}>
                      <CalendarDays />
                      Ajouter au calendrier
                    </Button>
                  )}
                  {eventConfig.emergencyPhone !== "" && (
                    <Button asChild variant="outline">
                      <a href={`tel:+221${eventConfig.emergencyPhone.replaceAll(" ", "")}`}>
                        Contact d’urgence · {eventConfig.emergencyPhone}
                      </a>
                    </Button>
                  )}
                  {eventConfig.contact !== "" && (
                    <Button asChild variant="link">
                      <a href={eventConfig.contact}>
                        Contacter l’organisation <ArrowUpRight />
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </section>

          <Dialog
            open={rsvpOpen}
            onOpenChange={(open) => {
              setRsvpOpen(open);
              if (!open && window.location.hash === "#rsvp") {
                history.replaceState(
                  history.state,
                  "",
                  window.location.pathname + window.location.search,
                );
              }
            }}
          >
            <DialogContent
              className="dialog-panel max-w-lg"
              aria-describedby={confirmed ? undefined : "rsvp-description"}
              onCloseAutoFocus={(event) => {
                event.preventDefault();
                const trigger = rsvpTrigger.current;
                if (redirectToProducts.current) {
                  redirectToProducts.current = false;
                  productsHeading.current?.focus({ preventScroll: true });
                  document.querySelector("#produits")?.scrollIntoView();
                } else if (confirmed) {
                  invitationTitle.current?.focus({ preventScroll: true });
                } else if (trigger?.isConnected === true) {
                  trigger.focus();
                } else if (trigger === null) {
                  heroButton.current?.focus();
                } else {
                  menuButton.current?.focus();
                }
              }}
            >
              {confirmed ? (
                <RsvpSuccess onProducts={viewProducts} />
              ) : (
                <>
                  <DialogTitle className="dialog-title pr-7">Confirmer ma présence</DialogTitle>
                  <DialogDescription id="rsvp-description">
                    Choisissez vos dates de présence à Djoloff Expo.
                  </DialogDescription>
                  {rsvpConfigured ? (
                    <RsvpForm
                      fallbackUrl={eventConfig.googleFormPublicUrl}
                      onConfirmed={confirmPresence}
                    />
                  ) : eventConfig.googleFormPublicUrl === "" ? (
                    <p className="section-copy">
                      Les confirmations de présence ouvriront prochainement.
                    </p>
                  ) : (
                    <Button asChild>
                      <a
                        href={eventConfig.googleFormPublicUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Ouvrir le formulaire officiel <ArrowUpRight />
                      </a>
                    </Button>
                  )}
                </>
              )}
            </DialogContent>
          </Dialog>

          {eventConfig.faq.length > 0 && (
            <section className="section-band">
              <div className="page-width max-w-3xl">
                <h2 className="section-title mb-8">Questions fréquentes</h2>
                {eventConfig.faq.map((item) => (
                  <details key={item.question} className="border-b border-border py-5">
                    <summary className="cursor-pointer text-sm font-medium">
                      {item.question}
                    </summary>
                    <p className="section-copy mt-3">{item.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          )}
        </main>
        <footer className="border-t border-border py-8">
          <div className="page-width flex flex-wrap items-center justify-between gap-6">
            <a href="#" className="brand text-primary">
              Djoloff Relax<span className="text-brand-accent">.</span>
            </a>
            <p className="text-xs text-muted-foreground">
              Djoloff Expo · Une invitation à se rencontrer
            </p>
            <div className="flex flex-wrap items-center gap-3">
              {eventConfig.contact !== "" && (
                <a className="nav-link" href={eventConfig.contact}>
                  Contact
                </a>
              )}
              {eventConfig.socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  aria-label={link.label}
                  title={link.label}
                  className="inline-grid size-11 place-items-center rounded-full border border-border text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {socialIcons[link.label]}
                </a>
              ))}
            </div>
          </div>
        </footer>
        {websiteNotice && !rsvpOpen && (
          <aside className="website-notice" aria-label="Site de Djoloff Relax">
            <a href="https://djolofrelax.com/" target="_blank" rel="noopener noreferrer">
              <span>
                <strong>Voir le site Djoloff Relax</strong>
                <small>djolofrelax.com</small>
              </span>
              <ArrowUpRight aria-hidden="true" />
            </a>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label="Fermer la notification"
              onClick={() => {
                setWebsiteNotice(false);
              }}
            >
              <X aria-hidden="true" />
            </Button>
          </aside>
        )}
        {showSticky && !confirmed && (
          <div className="sticky-rsvp md:hidden">
            <Button onClick={openRsvp} aria-haspopup="dialog" className="h-11 w-full">
              Confirmer ma présence <ArrowUpRight />
            </Button>
          </div>
        )}
      </div>
    </>
  );
}
