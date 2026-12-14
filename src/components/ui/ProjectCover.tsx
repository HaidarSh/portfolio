import Image from "next/image";
import { CoverArt } from "@/components/ui/CoverArt";
import { assetUrl } from "@/lib/site";
import { cn } from "@/lib/utils";

export function ProjectCover({
  title,
  accent,
  image,
  className,
}: {
  title: string;
  accent: string;
  image?: string | null;
  className?: string;
}) {
  if (image) {
    return (
      <div className={cn("relative overflow-hidden bg-panel", className)}>
        <Image
          src={assetUrl(image)}
          alt={title}
          fill
          className="cover-zoom object-cover"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>
    );
  }

  return <CoverArt title={title} accent={accent} className={className} />;
}
