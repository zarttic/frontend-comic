import { type HTMLAttributes, forwardRef } from "react";
import { clsx } from "clsx";

export interface SeparatorProps extends HTMLAttributes<HTMLDivElement> {}

export const Separator = forwardRef<HTMLDivElement, SeparatorProps>(
  ({ className, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={clsx("h-[2px] bg-comic-gray-300 w-full", className)}
        {...props}
      />
    );
  },
);

Separator.displayName = "Separator";
