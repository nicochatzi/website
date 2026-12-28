import type { ComponentProps } from "react";
import { ChevronDown } from "react-feather";

export function AppSelect(props: ComponentProps<"select">) {
  return (
    <span className="relative inline-flex max-w-full min-w-0 text-action">
      <select {...props} className="control w-full appearance-none ps-2 pe-7" />
      <ChevronDown
        aria-hidden="true"
        size={14}
        className="pointer-events-none absolute end-2 top-1/2 -translate-y-1/2"
      />
    </span>
  );
}
