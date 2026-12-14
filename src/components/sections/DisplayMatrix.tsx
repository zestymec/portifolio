import Image from "next/image";
import { ALT, IMAGES } from "@/lib/images";

export function DisplayMatrix() {
  return (
    <figure className="mx-auto w-full max-w-[23rem] lg:mx-0 lg:justify-self-end">
      <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-border bg-surface shadow-xl">
        <Image
          src={IMAGES.hero}
          alt={ALT.hero}
          fill
          fetchPriority="high"
          sizes="(max-width: 639px) 90vw, (max-width: 1023px) 60vw, 368px"
          className="object-cover object-[center_38%]"
        />
      </div>
    </figure>
  );
}
