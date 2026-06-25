"use client";

import { useEffect } from "react";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Uncaught error:", error);
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-white px-6">
      <div className="max-w-md text-center">
        <h2 className="mb-4 text-3xl font-bold text-black">Something went wrong</h2>
        <p className="mb-6 text-gray-600">
          An unexpected error occurred. Please try again.
        </p>
        <button
          onClick={reset}
          className="rounded-full border-2 border-black bg-[#4285F4] px-6 py-3 font-bold text-white hover:bg-[#3367d6] transition"
        >
          Try Again
        </button>
      </div>
    </div>
  );
}
