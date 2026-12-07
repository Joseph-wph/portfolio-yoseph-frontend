import * as React from "react";
import { cn } from "@/lib/utils";

export function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      className={cn(
        "min-h-28 w-full resize-none rounded-lg border border-primary-2 bg-primary-3/60 px-4 py-3 text-sm placeholder:text-neutral-400 focus-visible:outline-2 focus-visible:outline-primary-1 aria-invalid:border-red-500",
        className,
      )}
      {...props}
    />
  );
}
