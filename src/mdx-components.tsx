import type { MDXComponents } from "mdx/types";
import Image, { type StaticImageData } from "next/image";

/** A screenshot that runs wider than the text around it. */
function Shot({ src, alt, caption }: { src: StaticImageData; alt: string; caption: string }) {
  return (
    <figure className="shot">
      <Image
        src={src}
        alt={alt}
        sizes="(min-width: 1440px) 1088px, (min-width: 1024px) 76vw, 92vw"
        quality={85}
        className="w-full rounded-lg border border-line"
      />
      <figcaption className="mt-3 text-navy-soft">{caption}</figcaption>
    </figure>
  );
}

export function useMDXComponents(components: MDXComponents = {}): MDXComponents {
  return { ...components, Shot };
}
