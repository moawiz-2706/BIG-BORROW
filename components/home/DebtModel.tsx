"use client";

import { useId, useMemo, useState } from "react";

/**
 * "Debt is a tool" — an illustrative model where the USER enters every assumption.
 * No default rates, costs or values are shown. Outputs read "—" until inputs are complete.
 * Behind flags.calculator (off by default).
 */
type Field = { key: keyof Inputs; label: string; hint?: string; unit: "£" | "%" | "months" };
type Inputs = {
  price: string;
  works: string;
  sale: string;
  months: string;
  borrowPct: string;
  monthlyCostPct: string;
  feesPct: string;
  otherCosts: string;
};

const fields: Field[] = [
  { key: "price", label: "Purchase price", unit: "£" },
  { key: "works", label: "Works and other project costs", unit: "£" },
  { key: "sale", label: "Expected sale or end value", unit: "£" },
  { key: "months", label: "Hold period", unit: "months" },
  { key: "borrowPct", label: "Share of purchase price borrowed", hint: "Your assumption, not a lender's offer", unit: "%" },
  { key: "monthlyCostPct", label: "Monthly interest cost you are assuming", hint: "Use a figure from your own quotes", unit: "%" },
  { key: "feesPct", label: "Total lender and broker fees you are assuming", hint: "As a share of the amount borrowed", unit: "%" },
  { key: "otherCosts", label: "Other costs (legal, valuation, sale)", unit: "£" },
];

const gbp = (n: number) =>
  new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP", maximumFractionDigits: 0 }).format(n);
const pct = (n: number) => `${n.toFixed(1)}%`;

function num(v: string) {
  const n = Number(v.replace(/[£,\s%]/g, ""));
  return Number.isFinite(n) ? n : NaN;
}

export function DebtModel() {
  const id = useId();
  const [v, setV] = useState<Inputs>({
    price: "",
    works: "",
    sale: "",
    months: "",
    borrowPct: "",
    monthlyCostPct: "",
    feesPct: "",
    otherCosts: "",
  });

  const result = useMemo(() => {
    const n = Object.fromEntries(Object.entries(v).map(([k, val]) => [k, num(val)])) as Record<keyof Inputs, number>;
    const complete = Object.values(v).every((x) => x.trim() !== "") && Object.values(n).every((x) => !Number.isNaN(x));
    if (!complete || n.price <= 0 || n.months <= 0) return null;

    const cashIn = n.price + n.works + n.otherCosts;
    const cashProfit = n.sale - cashIn;

    const borrowed = n.price * (n.borrowPct / 100);
    const financeCost = borrowed * (n.monthlyCostPct / 100) * n.months + borrowed * (n.feesPct / 100);
    const levIn = cashIn - borrowed;
    const levProfit = n.sale - cashIn - financeCost;
    const dealsSameCapital = levIn > 0 ? Math.max(1, Math.floor(cashIn / levIn)) : 1;

    return {
      cash: { capital: cashIn, profit: cashProfit, roc: (cashProfit / cashIn) * 100 },
      lev: { capital: levIn, profit: levProfit, roc: levIn > 0 ? (levProfit / levIn) * 100 : NaN, financeCost, borrowed },
      dealsSameCapital,
    };
  }, [v]);

  const rows: { label: string; cash: string; lev: string }[] = result
    ? [
        { label: "Your capital in each deal", cash: gbp(result.cash.capital), lev: gbp(result.lev.capital) },
        { label: "Finance cost (your assumptions)", cash: gbp(0), lev: gbp(result.lev.financeCost) },
        { label: "Profit per deal", cash: gbp(result.cash.profit), lev: gbp(result.lev.profit) },
        { label: "Return on your capital", cash: pct(result.cash.roc), lev: Number.isNaN(result.lev.roc) ? "—" : pct(result.lev.roc) },
        { label: "Deals the same capital could cover", cash: "1", lev: String(result.dealsSameCapital) },
      ]
    : ["Your capital in each deal", "Finance cost (your assumptions)", "Profit per deal", "Return on your capital", "Deals the same capital could cover"].map(
        (label) => ({ label, cash: "—", lev: "—" }),
      );

  return (
    <div className="grid gap-px bg-rule lg:grid-cols-2">
      <form className="bg-ink-2 p-6 md:p-8" onSubmit={(e) => e.preventDefault()} aria-describedby={`${id}-note`}>
        <fieldset>
          <legend className="eyebrow text-muted">your assumptions — all fields required</legend>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {fields.map((f) => (
              <div key={f.key}>
                <label htmlFor={`${id}-${f.key}`} className="block text-sm font-semibold">
                  {f.label}
                </label>
                {f.hint && <p className="text-xs text-muted">{f.hint}</p>}
                <div className="mt-2 flex items-center border border-rule bg-ink focus-within:border-off-white">
                  {f.unit === "£" && <span className="pl-3 font-mono text-muted">£</span>}
                  <input
                    id={`${id}-${f.key}`}
                    inputMode="decimal"
                    autoComplete="off"
                    value={v[f.key]}
                    onChange={(e) => setV((s) => ({ ...s, [f.key]: e.target.value }))}
                    className="h-11 w-full bg-transparent px-3 font-mono text-off-white outline-none"
                  />
                  {f.unit !== "£" && <span className="pr-3 font-mono text-xs text-muted">{f.unit}</span>}
                </div>
              </div>
            ))}
          </div>
        </fieldset>
      </form>
      <div className="flex flex-col bg-ink p-6 md:p-8" aria-live="polite">
        <table className="w-full text-left">
          <caption className="eyebrow mb-6 text-left text-muted">the same deal, two ways</caption>
          <thead>
            <tr className="border-b border-rule font-mono text-xs text-muted">
              <th scope="col" className="py-3 font-normal" />
              <th scope="col" className="py-3 text-right font-normal">All cash</th>
              <th scope="col" className="py-3 text-right font-normal">With borrowing</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.label} className="border-b border-rule">
                <th scope="row" className="py-4 pr-4 text-sm font-normal text-off-white/80">{r.label}</th>
                <td className="py-4 text-right font-mono">{r.cash}</td>
                <td className="py-4 text-right font-mono">{r.lev}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p id={`${id}-note`} className="mt-6 text-sm font-semibold text-off-white">
          Illustrative only. Not a quote. Terms are set by lenders.
        </p>
        <p className="mt-2 text-xs leading-relaxed text-muted">
          This model uses only the figures you enter and simplifies tax, timing and costs. It is not a recommendation to
          borrow. Borrowing magnifies losses as well as gains.
        </p>
      </div>
    </div>
  );
}
