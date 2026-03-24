import { type HTMLAttributes } from "react";
import { clsx } from "clsx";

interface SpinnerProps extends HTMLAttributes<HTMLDivElement> {
  size?: "sm" | "md" | "lg";
}

export function Spinner({ className, size = "md", ...props }: SpinnerProps) {
  const sizes = {
    sm: "w-4 h-4 border-2",
    md: "w-6 h-6 border-2",
    lg: "w-8 h-8 border-3",
  };

  return (
    <div
      className={clsx(
        "border-comic-black border-t-transparent rounded-full animate-spin",
        sizes[size],
        className,
      )}
      {...props}
    />
  );
}

interface LoadingOverlayProps {
  message?: string;
}

export function LoadingOverlay({ message = "加载中..." }: LoadingOverlayProps) {
  return (
    <div className="fixed inset-0 bg-comic-gray-800/20 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-comic-white border-3 border-comic-black rounded-sm p-8 shadow-sketch-lg flex flex-col items-center gap-4">
        <Spinner size="lg" />
        <p className="font-marker text-comic-gray-800">{message}</p>
      </div>
    </div>
  );
}

interface GeneratingOverlayProps {
  message?: string;
}

export function GeneratingOverlay({
  message = "试卷生成中...",
}: GeneratingOverlayProps) {
  return (
    <div className="fixed inset-0 bg-comic-gray-800/20 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-comic-white border-3 border-comic-black rounded-sm p-8 shadow-sketch-lg flex flex-col items-center gap-4">
        <Spinner size="lg" />
        <p className="font-marker text-comic-gray-800 animate-pulse">
          {message}
        </p>
      </div>
    </div>
  );
}
