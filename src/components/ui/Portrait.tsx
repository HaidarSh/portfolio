import Image from "next/image";
import { assetUrl } from "@/lib/site";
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
    <div className={cn("relative overflow-hidden border border-line bg-surface", className)}>
      <Image
        src={assetUrl(src)}
        alt={alt}
        fill
        priority={priority}
        className="object-cover"
        sizes="(max-width: 768px) 70vw, 360px"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-bg/40 via-transparent to-transparent" />
    </div>
  );
}
