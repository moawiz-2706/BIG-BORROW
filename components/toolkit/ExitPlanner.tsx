"use client";

import { useId, useState } from "react";
import { cn } from "@/lib/cn";

/**
 * Exit route planner — a structured self-check, not a calculator.
 * No figures, rates or outcomes. Answers stay in the browser.
 */
const questions = [
  { q: "Can you name the specific event that repays the borrowing?", tip: "A sale, a refinance, or another defined source of funds — not just 'the market'." },
  { q: "Have you checked the exit with the people it depends on?", tip: "Agents for a sale, or a term lender or brokerage for a refinance." },
  { q: "Could the project carry the extra cost if the exit takes noticeably longer?", tip: "Interest, fees and holding costs keep running while you wait." },
  { q: "Would the exit still work if the end value came in lower than you expect?", tip: "Lenders' valuers set the figure that counts." },
  { q: "Do you have a second exit if the first one stalls?", tip: "And a point at which you'd switch to it." },
  { q: "Do you understand what happens at the end of the term?", tip: "Extensions, default interest and fees are set out in the facility terms." },
  { q: "Do you know what you're guaranteeing personally?", tip: "Read the guarantee, and take independent legal advice." },
];

type A = "yes" | "no" | "unsure";

export function ExitPlanner() {
  const id = useId();
  const [answers, setAnswers] = useState<Record<number, A>>({});
  const answered = Object.keys(answers).length;
  const gaps = questions.filter((_, i) => answers[i] && answers[i] !== "yes");

  return (
    <div className="grid gap-px bg-rule lg:grid-cols-12">
      <ol className="bg-ink-2 p-6 md:p-8 lg:col-span-8">
        {questions.map((item, i) => (
          <li key={item.q} className="border-b border-rule py-6 first:pt-0 last:border-0">
            <fieldset>
              <legend className="flex gap-4">
                <span className="font-mono text-sm text-muted">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-semibold">{item.q}</span>
              </legend>
              <p className="mt-1 pl-9 text-sm text-muted">{item.tip}</p>
              <div className="mt-4 flex flex-wrap gap-2 pl-9">
                {(["yes", "no", "unsure"] as A[]).map((a) => (
                  <label
                    key={a}
                    className={cn(
                      "inline-flex min-h-10 cursor-pointer items-center border px-4 text-sm font-semibold capitalize transition-colors has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-lime",
                      answers[i] === a ? "border-off-white bg-off-white text-ink" : "border-rule hover:border-off-white/60",
                    )}
                  >
                    <input
                      type="radio"
                      name={`${id}-${i}`}
                      value={a}
                      checked={answers[i] === a}
                      onChange={() => setAnswers((s) => ({ ...s, [i]: a }))}
                      className="sr-only"
                    />
                    {a === "unsure" ? "Not sure" : a}
                  </label>
                ))}
              </div>
            </fieldset>
          </li>
        ))}
      </ol>
      <div className="bg-ink p-6 md:p-8 lg:col-span-4" aria-live="polite">
        <p className="eyebrow text-muted">your gaps</p>
        <p className="mt-3 font-mono text-4xl">
          {answered === 0 ? "—" : `${gaps.length}/${answered}`}
        </p>
        {answered > 0 && gaps.length === 0 && <p className="mt-4 text-off-white/80">No gaps so far. Keep your answers handy for the brokerage.</p>}
        {gaps.length > 0 && (
          <ul className="mt-4 space-y-3 text-sm text-off-white/80">
            {gaps.map((g) => (
              <li key={g.q} className="border-l-2 border-off-white/40 pl-3">
                {g.q}
              </li>
            ))}
          </ul>
        )}
        <p className="mt-8 text-xs leading-relaxed text-muted">
          A self-check to help you prepare. It doesn&apos;t assess eligibility or predict any outcome, and nothing you select
          is stored or sent.
        </p>
      </div>
    </div>
  );
}
