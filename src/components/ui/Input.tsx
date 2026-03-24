import { type InputHTMLAttributes, forwardRef } from "react";
import { clsx } from "clsx";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, error, ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={clsx(
          "w-full px-3 py-2 rounded-sm border-3 border-comic-black",
          "bg-comic-white font-comic text-comic-gray-800",
          "focus:outline-none focus:ring-2 focus:ring-comic-gray-400 focus:ring-offset-1",
          "placeholder:text-comic-gray-400",
          "disabled:cursor-not-allowed disabled:opacity-50",
          error && "border-red-500 focus:ring-red-400",
          className,
        )}
        {...props}
      />
    );
  },
);

Input.displayName = "Input";
