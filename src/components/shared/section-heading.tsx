import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  highlight: string;
  description?: string;
  align?: "center" | "left";
  className?: string;
}

export function SectionHeading({ title, highlight, description, align = "center", className }: SectionHeadingProps) {
  return (
    <div className={cn("space-y-3", align === "center" ? "mx-auto max-w-2xl text-center" : "text-left", className)}>
      <h2 className="text-2xl font-bold text-neutral-900 md:text-3xl lg:text-4xl">
        {title} <span className="text-primary-1">{highlight}</span>
      </h2>
      {description && <p className="text-sm text-neutral-700 md:text-base">{description}</p>}
    </div>
  );
}
