import { type HTMLAttributes, forwardRef } from "react";
import { clsx } from "clsx";

export interface LabelProps extends HTMLAttributes<HTMLLabelElement> {}

export const Label = forwardRef<HTMLLabelElement, LabelProps>(
  ({ className, ...props }, ref) => {
    return (
      <label
        ref={ref}
        className={clsx(
          "block text-sm font-comic font-medium text-comic-gray-800 mb-1",
          className,
        )}
        {...props}
      />
    );
  },
);

Label.displayName = "Label";
