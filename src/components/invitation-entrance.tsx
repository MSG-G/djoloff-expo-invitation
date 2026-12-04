import { useState } from "react";
import type { ReactElement } from "react";
import { Button } from "@/components/ui/button";

export function InvitationEntrance({ onOpen }: { onOpen: () => void }): ReactElement {
  const [opening, setOpening] = useState(false);
  return (
    <section className="entrance" aria-label="Entrée de Djoloff Expo" data-opening={opening}>
      <div className="entrance-door" aria-hidden="true">
        <div className="entrance-leaf entrance-leaf-left" />
        <div className="entrance-leaf entrance-leaf-right" />
      </div>
      <div
        className="entrance-copy"
        onAnimationEnd={(event) => {
          if (opening && event.target === event.currentTarget) {
            onOpen();
          }
        }}
      >
        <div className="entrance-logos">
          <img
            className="entrance-organizer"
            src="/brand/djoloff-relax.webp"
            alt="Djoloff Relax"
            width={316}
            height={194}
          />
          <img
            src="/brand/djoloff-expo.webp"
            alt="Djoloff Expo"
            width={64}
            height={64}
            loading="eager"
          />
        </div>
        <p className="eyebrow">Invitation officielle</p>
        <h2>Vous êtes invité(e)</h2>
        <p className="entrance-event">Djoloff Expo</p>
        <Button
          type="button"
          className="entrance-action"
          variant="outline"
          aria-disabled={opening}
          onClick={() => {
            if (opening) {
              return;
            }
            if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
              onOpen();
            } else {
              setOpening(true);
            }
          }}
        >
          Cliquer pour ouvrir
        </Button>
      </div>
    </section>
  );
}
