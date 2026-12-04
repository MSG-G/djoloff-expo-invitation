import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import type { ReactElement } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import type { Product } from "@/data/event";
import { contactUrl, formatPrice } from "@/lib/event-helpers";

export function ProductCard({
  product,
  exhibitorName,
  demo = false,
}: {
  product: Product;
  exhibitorName?: string;
  demo?: boolean;
}): ReactElement {
  const [imageIndex, setImageIndex] = useState(0);
  return (
    <Dialog
      onOpenChange={(open) => {
        if (open) {
          setImageIndex(0);
        }
      }}
    >
      <DialogTrigger asChild>
        <Button
          variant="ghost"
          className="product-trigger group"
          aria-label={`Voir le produit : ${product.name}`}
        >
          <div className="relative w-full overflow-hidden rounded-sm bg-surface">
            <img
              className="product-image"
              src={product.images[0]}
              alt={product.name}
              loading="lazy"
              decoding="async"
            />
            {product.featured === true && (
              <span className="absolute left-4 top-4 rounded-sm bg-background px-3 py-1.5 text-[10px] font-medium text-primary">
                Mis en avant
              </span>
            )}
            <span className="product-view absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-sm bg-background/95 px-4 py-3 text-xs text-primary">
              Voir le produit <ArrowUpRight className="size-4" />
            </span>
          </div>
          <div className="w-full pt-5">
            <span className="eyebrow text-muted-foreground">{product.category}</span>
            <h3 className="product-name mt-1.5 text-foreground">{product.name}</h3>
            {exhibitorName !== undefined && (
              <p className="mt-1 text-xs text-primary">{exhibitorName}</p>
            )}
            <p className="mt-2 text-[13px] font-normal leading-relaxed text-muted-foreground">
              {product.description}
            </p>
            {product.price !== undefined && (
              <p className="mt-3 text-sm text-primary">{formatPrice(product.price)}</p>
            )}
          </div>
        </Button>
      </DialogTrigger>
      <DialogContent className="dialog-panel">
        <div className="relative overflow-hidden rounded-sm bg-surface">
          <img
            key={imageIndex}
            src={product.images[imageIndex]}
            decoding="async"
            alt={`${product.name} — photo ${imageIndex + 1}`}
            className="gallery-image aspect-[4/3] w-full bg-white object-contain"
          />
          {product.images.length > 1 && (
            <div className="absolute bottom-3 left-3 right-3 flex justify-between">
              <Button
                variant="secondary"
                size="icon"
                aria-label="Photo précédente"
                onClick={() => {
                  setImageIndex((imageIndex + product.images.length - 1) % product.images.length);
                }}
              >
                <ChevronLeft />
              </Button>
              <Button
                variant="secondary"
                size="icon"
                aria-label="Photo suivante"
                onClick={() => {
                  setImageIndex((imageIndex + 1) % product.images.length);
                }}
              >
                <ChevronRight />
              </Button>
            </div>
          )}
        </div>
        <div className="flex items-center justify-between gap-3">
          <span className="eyebrow text-primary">{product.category}</span>
          {demo && <span className="demo-label">Produit de démonstration</span>}
        </div>
        <DialogTitle className="dialog-title">{product.name}</DialogTitle>
        {exhibitorName !== undefined && <p className="text-sm text-primary">{exhibitorName}</p>}
        <DialogDescription className="leading-relaxed">
          {product.details ?? product.description}
        </DialogDescription>
        {product.price !== undefined && (
          <p className="font-medium text-primary">{formatPrice(product.price)}</p>
        )}
        {product.contact !== undefined && product.contact !== "" && (
          <Button asChild>
            <a
              href={contactUrl(product.contact, product.name)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Se renseigner sur ce produit <ArrowUpRight />
            </a>
          </Button>
        )}
      </DialogContent>
    </Dialog>
  );
}
