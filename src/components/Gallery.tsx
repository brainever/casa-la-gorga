import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { SmartImage } from "./SmartImage";
import type { Copy } from "@/content";

const galleryImages = ["living", "terrace", "kitchen", "garden", "roses", "fireplace", "hammock", "path", "kitchen-detail", "bathroom", "house-side"];

export function Gallery({ copy: siteCopy }: { copy: Copy }) {
  const text = siteCopy.gallery;
  const [active, setActive] = useState<number | null>(null);
  const close = () => setActive(null);
  const move = (direction: number) => setActive((current) => current === null ? null : (current + direction + galleryImages.length) % galleryImages.length);

  useEffect(() => {
    if (active === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") move(1);
      if (event.key === "ArrowLeft") move(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  return (
    <>
      <div className="gallery-grid">
        {galleryImages.slice(0, 6).map((name, index) => (
          <button key={name} type="button" className={`gallery-tile gallery-tile-${index + 1}`} onClick={() => setActive(index)} aria-label={`${text.open} ${index + 1}`}>
            <SmartImage name={name} alt={`Casa La Gorga — ${siteCopy.gallery.label} ${index + 1}`} />
            <span className="gallery-index">{String(index + 1).padStart(2, "0")}</span>
          </button>
        ))}
      </div>

      <Dialog open={active !== null} onOpenChange={(open) => !open && close()}>
        <DialogContent className="lightbox" showCloseButton={false}>
          <DialogTitle className="sr-only">Casa La Gorga</DialogTitle>
          <DialogDescription className="sr-only">{text.open}</DialogDescription>
          {active !== null && (
            <>
              <img className="lightbox-image" src={`/images/${galleryImages[active]}.webp`} alt={`Casa La Gorga — ${active + 1}`} />
              <div className="lightbox-count">{String(active + 1).padStart(2, "0")} / {String(galleryImages.length).padStart(2, "0")}</div>
              <button className="lightbox-close" type="button" onClick={close} aria-label={text.close}><X /></button>
              <button className="lightbox-prev" type="button" onClick={() => move(-1)} aria-label={text.previous}><ArrowLeft /></button>
              <button className="lightbox-next" type="button" onClick={() => move(1)} aria-label={text.next}><ArrowRight /></button>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
