import * as React from "react";
import { cn } from "@/lib/utils";

export function Input({ className, type = "text", ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      className={cn(
        "h-11 w-full rounded-lg border border-primary-2 bg-primary-3/60 px-4 text-sm placeholder:text-neutral-400 focus-visible:outline-2 focus-visible:outline-primary-1 aria-invalid:border-red-500",
        className,
      )}
      {...props}
    />
  );
}
