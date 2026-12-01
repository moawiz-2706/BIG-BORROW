"use client";

export function PrintButton() {
  return (
    <button type="button" onClick={() => window.print()} className="mt-6 inline-block font-semibold underline underline-offset-4">
      Print this checklist
    </button>
  );
}
