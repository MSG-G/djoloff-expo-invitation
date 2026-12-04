import { useEffect, useRef, useState } from "react";
import type { ReactElement } from "react";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DialogTitle } from "@/components/ui/dialog";

const countdownSeconds = 7;

export function RsvpSuccess({ onProducts }: { onProducts: () => void }): ReactElement {
  const [seconds, setSeconds] = useState(countdownSeconds);
  const title = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    title.current?.focus();
    const interval = window.setInterval(() => {
      setSeconds((remaining) => Math.max(1, remaining - 1));
    }, 1000);
    const redirect = window.setTimeout(onProducts, countdownSeconds * 1000);
    return () => {
      window.clearInterval(interval);
      window.clearTimeout(redirect);
    };
  }, [onProducts]);

  return (
    <div className="rsvp-success">
      <span className="rsvp-success-icon" aria-hidden="true">
        <Check />
      </span>
      <DialogTitle ref={title} tabIndex={-1} className="dialog-title">
        Merci, votre présence est confirmée.
      </DialogTitle>
      <Button type="button" onClick={onProducts}>
        Voir les produits <ArrowRight aria-hidden="true" />
      </Button>
      <p className="text-sm text-muted-foreground">
        Ouverture automatique du catalogue dans <span className="tabular-nums">{seconds} s</span>
      </p>
    </div>
  );
}
