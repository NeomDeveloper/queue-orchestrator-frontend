import React from "react";

export function Card({ children }: { children: React.ReactNode }) {
  return (
    <div className="p-4 rounded-2xl border border-gray-200 shadow-sm bg-white">
      {children}
    </div>
  );
}
