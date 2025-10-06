import type { JSX } from "react";

// Helper function to render fallback avatar
export const renderFallbackCircle = (initials: string): JSX.Element => (
  <div className="w-10 h-10 flex items-center justify-center bg-halloween-orange rounded-full text-white font-bold">
    {initials}
  </div>
);


export const renderFallbackCircleForProfile = (initials: string): JSX.Element => (
  <div className="w-50 h-50 flex items-center justify-center bg-halloween-orange rounded-full text-white font-bold text-5xl">
    {initials}
  </div>
);