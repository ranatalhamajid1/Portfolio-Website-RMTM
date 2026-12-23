import type { MDXComponents } from "mdx/types";
import Image, { type StaticImageData } from "next/image";
import { slugify } from "@/lib/content";

/** A screenshot that runs wider than the text around it. */
function Shot({ src, alt, caption }: { src: StaticImageData; alt: string; caption: string }) {
  return (
    <figure className="shot">
      <div className="sheet">
        <Image src={src} alt={alt} sizes="(min-width: 100rem) 66rem, (min-width: 64rem) 70vw, 92vw" quality={85} />
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export function useMDXComponents(components: MDXComponents = {}): MDXComponents {
  return {
    ...components,
    Shot,
    h2: ({ children }) => (
      <h2 id={typeof children === "string" ? slugify(children) : undefined}>{children}</h2>
    ),
  };
}
