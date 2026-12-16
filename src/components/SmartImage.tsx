import { useState } from "react";
import { cn } from "@/lib/utils";

type SmartImageProps = {
  name: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  eager?: boolean;
};

export function SmartImage({ name, alt, className, imageClassName, eager = false }: SmartImageProps) {
  const [loaded, setLoaded] = useState(false);
  return (
    <span
      className={cn("smart-image", loaded && "is-loaded", className)}
      style={{ backgroundImage: `url(/images/${name}-tiny.webp)` }}
    >
      <img
        src={`/images/${name}.webp`}
        srcSet={`/images/${name}-640.webp 640w, /images/${name}.webp 1200w`}
        sizes="(max-width: 768px) 100vw, 60vw"
        alt={alt}
        className={imageClassName}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "auto"}
        onLoad={() => setLoaded(true)}
      />
    </span>
  );
}
