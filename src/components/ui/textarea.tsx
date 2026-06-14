import * as React from "react";

import { cn } from "@/lib/utils";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      className={cn(
        "flex min-h-28 w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-900 outline-none transition placeholder:text-zinc-400 focus-visible:border-[#FC4C02] focus-visible:ring-4 focus-visible:ring-orange-100",
        className,
      )}
      {...props}
    />
  );
}

export { Textarea };
