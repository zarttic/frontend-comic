import { type HTMLAttributes, forwardRef } from "react";
import { clsx } from "clsx";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  elevated?: boolean;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, elevated = false, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={clsx(
          "bg-comic-white rounded-sm border-3 border-comic-black p-4 md:p-6",
          elevated ? "shadow-sketch-lg" : "shadow-sketch",
          className,
        )}
        {...props}
      />
    );
  },
);

Card.displayName = "Card";
