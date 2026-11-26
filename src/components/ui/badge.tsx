import type * as React from "react";
import { cn } from "@/lib/utils";

export function Badge({ className, ...props }: React.ComponentProps<"span">) {
  return <span className={cn("inline-flex rounded-full border border-border px-2.5 py-0.5 text-xs font-medium text-muted-foreground", className)} {...props} />;
}
