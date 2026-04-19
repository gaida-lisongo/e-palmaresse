// src/components/Global/ErrorDisplay.tsx
"use client";

import {
  ExclamationTriangleIcon,
  ArrowPathIcon,
} from "@heroicons/react/24/outline";

type ErrorProps = {
  message?: string;
  onRetry?: () => void;
  fullScreen?: boolean;
};

export function ErrorDisplay({
  message = "Une erreur est survenue lors du traitement.",
  onRetry,
  fullScreen = false,
}: ErrorProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-4 p-6 text-center ${
        fullScreen
          ? "fixed inset-0 z-50 bg-white/90 backdrop-blur-md dark:bg-dark/90"
          : ""
      }`}
    >
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-100 dark:bg-red-900/20">
        <ExclamationTriangleIcon className="h-10 w-10 text-red-600" />
      </div>

      <div className="space-y-2">
        <h3 className="text-lg font-semibold text-dark dark:text-white">
          Oups !
        </h3>
        <p className="max-w-xs text-sm text-gray-500 dark:text-gray-400">
          {message}
        </p>
      </div>

      {onRetry && (
        <button
          onClick={onRetry}
          className="transition-hover flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary/90"
        >
          <ArrowPathIcon className="h-4 w-4" />
          Réessayer
        </button>
      )}
    </div>
  );
}
