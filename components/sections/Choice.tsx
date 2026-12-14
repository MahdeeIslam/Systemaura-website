"use client";
import { Children, useState, useEffect, type ReactNode } from "react";
export function Choice({
  labels,
  children,
}: {
  labels: string[];
  children: ReactNode;
}) {
  const [current, set] = useState<number | null>(null);
  useEffect(() => set(0), []);
  return (
    <>
      <div
        role="tablist"
        aria-label="Business needs"
        className="choices"
        hidden={current === null}
      >
        {labels.map((label, i) => (
          <button
            key={label}
            role="tab"
            id={"choice" + i}
            aria-controls={"panel" + i}
            aria-selected={current === i}
            tabIndex={current === i ? 0 : -1}
            onClick={() => set(i)}
            onKeyDown={(e) => {
              const next = (
                {
                  ArrowLeft: (i + labels.length - 1) % labels.length,
                  ArrowRight: (i + 1) % labels.length,
                  Home: 0,
                  End: labels.length - 1,
                } as Record<string, number>
              )[e.key];
              if (next !== undefined) {
                e.preventDefault();
                set(next);
                document.getElementById("choice" + next)?.focus();
              }
            }}
          >
            {label}
          </button>
        ))}
      </div>
      {Children.map(children, (child, i) => (
        <div
          id={"panel" + i}
          role="tabpanel"
          aria-labelledby={"choice" + i}
          tabIndex={0}
          hidden={current !== null && current !== i}
        >
          {child}
        </div>
      ))}
    </>
  );
}
