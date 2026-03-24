import { type HTMLAttributes, forwardRef } from "react";
import { clsx } from "clsx";

export interface AlertProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "success" | "warning" | "danger";
}

export const Alert = forwardRef<HTMLDivElement, AlertProps>(
  ({ className, variant = "default", ...props }, ref) => {
    const variants = {
      default: "bg-comic-gray-100 border-comic-gray-400 text-comic-gray-800",
      success: "bg-green-50 border-green-600 text-green-700",
      warning: "bg-yellow-50 border-yellow-600 text-yellow-700",
      danger: "bg-red-50 border-red-600 text-red-700",
    };

    return (
      <div
        ref={ref}
        className={clsx(
          "p-3 rounded-sm border-3 font-comic text-sm",
          variants[variant],
          className,
        )}
        {...props}
      />
    );
  },
);

Alert.displayName = "Alert";
