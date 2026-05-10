"use client";

import ErrorMessage from "@/components/ErrorMessage";

export default function ProductError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="px-4 py-16">
      <ErrorMessage
        title="Product could not be loaded"
        message={error.message}
        action={
          <button
            onClick={reset}
            className="rounded-md bg-emerald-700 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-800"
          >
            Try again
          </button>
        }
      />
    </main>
  );
}
