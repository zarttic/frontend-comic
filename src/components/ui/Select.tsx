import { type SelectHTMLAttributes, forwardRef } from "react";
import { clsx } from "clsx";

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  error?: boolean;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, error, ...props }, ref) => {
    return (
      <select
        ref={ref}
        className={clsx(
          "w-full px-3 py-2 rounded-sm border-3 border-comic-black",
          "bg-comic-white font-comic text-comic-gray-800",
          "focus:outline-none focus:ring-2 focus:ring-comic-gray-400 focus:ring-offset-1",
          "disabled:cursor-not-allowed disabled:opacity-50",
          error && "border-red-500 focus:ring-red-400",
          className,
        )}
        {...props}
      />
    );
  },
);

Select.displayName = "Select";
