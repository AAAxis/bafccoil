import { cn } from "@/lib/utils";

type Props = {
  title: string;
  kicker?: string;
  text?: string;
  align?: "start" | "center";
  as?: "h1" | "h2" | "h3";
  tone?: "dark" | "light";
  bar?: boolean;
  className?: string;
};

export function SectionHeading({ title, kicker, text, align = "start", as: Tag = "h2", tone = "dark", bar = true, className }: Props) {
  const light = tone === "light";
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      {kicker && (
        <p className={cn("mb-2 text-sm font-semibold", light ? "text-white/80" : "text-primary")}>
          <span className="relative inline-block before:absolute before:top-1/2 before:-start-8 before:h-0.5 before:w-6 before:bg-current before:content-['']">{kicker}</span>
        </p>
      )}
      <Tag className={cn(light && "text-white", bar && "title-bar", align === "center" && "[&.title-bar]:after:mx-auto")}>{title}</Tag>
      {text && <p className={cn("mt-4 text-lg", light ? "text-white/85" : "text-muted")}>{text}</p>}
    </div>
  );
}
