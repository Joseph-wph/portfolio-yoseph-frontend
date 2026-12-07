import { cn } from "@/lib/utils";
import { Container } from "@/components/shared/container";

interface SectionProps extends React.ComponentProps<"section"> {
  tone?: "white" | "soft";
  containerClassName?: string;
}

export function Section({ tone = "white", className, containerClassName, children, ...props }: SectionProps) {
  return (
    <section className={cn("py-14 md:py-20", tone === "soft" ? "bg-primary-3" : "bg-white", className)} {...props}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
