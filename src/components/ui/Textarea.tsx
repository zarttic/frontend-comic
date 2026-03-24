import { type TextareaHTMLAttributes, forwardRef } from "react";
import { clsx } from "clsx";

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: boolean;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, error, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        className={clsx(
          "w-full px-3 py-2 rounded-sm border-3 border-comic-black min-h-[120px] resize-y",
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

Textarea.displayName = "Textarea";
