import * as React from "react";

import { cn } from "@/lib/utils";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      className={cn(
        "flex h-11 w-full rounded-2xl border border-zinc-200 bg-white px-4 py-2 text-sm text-zinc-900 outline-none transition placeholder:text-zinc-400 focus-visible:border-[#FC4C02] focus-visible:ring-4 focus-visible:ring-orange-100",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
