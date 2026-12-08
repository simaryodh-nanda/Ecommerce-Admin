"use client";
import { useRef } from "react";

export function OtpInput({ value, onChange, length = 6, error }: { value: string; onChange: (value: string) => void; length?: number; error?: boolean }) {
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const digits = Array.from({ length }, (_, index) => value[index] ?? "");

  const setDigit = (index: number, digit: string) => {
    const next = digits.slice();
    next[index] = digit;
    onChange(next.join("").slice(0, length));
  };

  return (
    <div className="flex justify-between gap-2" role="group" aria-label="One-time password">
      {digits.map((digit, index) => (
        <input
          key={index}
          ref={(element) => { inputRefs.current[index] = element; }}
          value={digit}
          inputMode="numeric"
          autoComplete={index === 0 ? "one-time-code" : "off"}
          maxLength={1}
          aria-label={`Digit ${index + 1}`}
          aria-invalid={error}
          onChange={(event) => {
            const typed = event.target.value.replace(/\D/g, "").slice(-1);
            setDigit(index, typed);
            if (typed && index < length - 1) inputRefs.current[index + 1]?.focus();
          }}
          onKeyDown={(event) => {
            if (event.key === "Backspace" && !digits[index] && index > 0) inputRefs.current[index - 1]?.focus();
          }}
          onPaste={(event) => {
            const pasted = event.clipboardData.getData("text").replace(/\D/g, "").slice(0, length);
            if (pasted) { event.preventDefault(); onChange(pasted); inputRefs.current[Math.min(pasted.length, length - 1)]?.focus(); }
          }}
          className={`h-12 w-full min-w-0 rounded-[12px] border bg-menu text-center text-lg font-semibold text-tx1 outline-none transition focus:border-pr focus:ring-2 focus:ring-pr/20 ${error ? "border-dg" : "border-bd2"}`}
        />
      ))}
    </div>
  );
}
