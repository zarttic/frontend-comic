import { type HTMLAttributes, forwardRef } from "react";
import { clsx } from "clsx";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: "primary" | "muted" | "success" | "warning" | "danger";
}

export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = "primary", ...props }, ref) => {
    const variants = {
      primary: "bg-comic-white text-comic-gray-800 border-comic-gray-400",
      muted: "bg-comic-gray-200 text-comic-gray-600 border-comic-gray-300",
      success: "bg-comic-white text-green-700 border-green-600",
      warning: "bg-comic-white text-yellow-700 border-yellow-600",
      danger: "bg-comic-white text-red-700 border-red-600",
    };

    return (
      <span
        ref={ref}
        className={clsx(
          "inline-flex items-center px-2 py-0.5 rounded-sm border-2 font-comic text-sm font-medium",
          variants[variant],
          className,
        )}
        {...props}
      />
    );
  },
);

Badge.displayName = "Badge";
