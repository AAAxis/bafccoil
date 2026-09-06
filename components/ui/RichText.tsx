import Image from "next/image";
import type { RichBlock } from "@/content/types";
import { cn } from "@/lib/utils";

/**
 * Renders typed content blocks. `html` blocks come from our own content files
 * (static, authored in the repo), never from user input.
 */
export function RichText({ blocks, className }: { blocks: RichBlock[]; className?: string }) {
  return (
    <div className={cn("prose-rtl", className)}>
      {blocks.map((b, i) => {
        switch (b.type) {
          case "h2":
            return <h2 key={i}>{b.text}</h2>;
          case "h3":
            return <h3 key={i}>{b.text}</h3>;
          case "h4":
            return <h4 key={i}>{b.text}</h4>;
          case "p":
            return <p key={i}>{b.text}</p>;
          case "html":
            return <p key={i} dangerouslySetInnerHTML={{ __html: b.html }} />;
          case "ul":
            return (
              <ul key={i}>
                {b.items.map((it, j) => (
                  <li key={j}>{it}</li>
                ))}
              </ul>
            );
          case "ol":
            return (
              <ol key={i}>
                {b.items.map((it, j) => (
                  <li key={j}>{it}</li>
                ))}
              </ol>
            );
          case "quote":
            return (
              <blockquote key={i} className="my-6 border-s-4 border-primary bg-mist p-5 italic">
                {b.text}
              </blockquote>
            );
          case "image":
            return <Image key={i} src={b.src} alt={b.alt} width={b.width} height={b.height} sizes="(min-width:1024px) 720px, 100vw" className="my-8 w-full rounded-card object-cover" />;
        }
      })}
    </div>
  );
}
