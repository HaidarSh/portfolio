import Image from "next/image";
import { cn } from "@/lib/utils";

export function Portrait({
  src,
  alt,
  className,
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div
      className={cn(
        "portrait-shine group relative overflow-hidden bg-elevated ring-1 ring-gold/35",
        className,
      )}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        className="object-cover transition duration-700 group-hover:scale-105"
        sizes="(max-width: 768px) 70vw, 360px"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-void/50 via-transparent to-ivory/5" />
    </div>
  );
}
