import { type ButtonHTMLAttributes, forwardRef } from "react";
import { clsx } from "clsx";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger" | "ghost";
  size?: "sm" | "md" | "lg";
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    const baseStyles =
      "inline-flex items-center justify-center gap-2 font-comic font-medium rounded-sm border-3 border-comic-black transition-all duration-200 hover:-translate-y-0.5 hover:-translate-x-0.5 active:translate-y-0 active:translate-x-0 disabled:opacity-50 disabled:pointer-events-none";

    const variants = {
      primary:
        "bg-comic-white text-comic-black shadow-sketch hover:bg-comic-gray-800 hover:text-comic-white hover:shadow-sketch-lg",
      secondary:
        "bg-comic-gray-200 text-comic-black shadow-sketch-sm hover:bg-comic-gray-400 hover:shadow-sketch",
      danger:
        "bg-comic-white text-comic-black shadow-sketch hover:bg-comic-gray-800 hover:text-comic-white hover:shadow-sketch-lg",
      ghost: "bg-transparent text-comic-gray-800 hover:bg-comic-gray-200",
    };

    const sizes = {
      sm: "px-3 py-1.5 text-sm",
      md: "px-4 py-2 text-base",
      lg: "px-6 py-3 text-lg",
    };

    return (
      <button
        ref={ref}
        className={clsx(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      />
    );
  },
);

Button.displayName = "Button";
