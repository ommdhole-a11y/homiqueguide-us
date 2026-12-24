"use client";

import { useState, useMemo } from "react";
import { formatCurrency } from "@/lib/utils";

export default function PropertyTaxCalculator() {
  const [homeValue, setHomeValue] = useState("");
  const [taxRate, setTaxRate] = useState(1.2);
  const [exemptions, setExemptions] = useState("");

  const results = useMemo(() => {
    const taxableValue = Math.max(0, homeValue - exemptions);
    const annualTax = taxableValue * (taxRate / 100);
    const monthlyTax = annualTax / 12;
    const effectiveRate = homeValue > 0 ? (annualTax / homeValue) * 100 : 0;

    return { taxableValue, annualTax, monthlyTax, effectiveRate };
  }, [homeValue, taxRate, exemptions]);

  return (
    <div className="space-y-6">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="label-field">Assessed Home Value</label>
          <input
            type="number"
            className="input-field"
            value={homeValue}
            onChange={(e) => setHomeValue(e.target.value === "" ? "" : Number(e.target.value))}
            min={0}
          />
        </div>
        <div>
          <label className="label-field">Property Tax Rate (%)</label>
          <input
            type="number"
            className="input-field"
            value={taxRate}
            onChange={(e) => setTaxRate(e.target.value === "" ? "" : Number(e.target.value))}
            min={0}
            step={0.01}
          />
        </div>
        <div className="sm:col-span-2">
          <label className="label-field">Exemptions / Deductions</label>
          <input
            type="number"
            className="input-field"
            value={exemptions}
            onChange={(e) => setExemptions(e.target.value === "" ? "" : Number(e.target.value))}
            min={0}
          />
        </div>
      </div>

      <div className="rounded-xl bg-primary-light p-6">
        <h3 className="text-lg font-semibold text-heading">Tax Estimate</h3>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted">Taxable Value</span>
            <span className="font-medium text-heading">
              {formatCurrency(results.taxableValue)}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted">Effective Tax Rate</span>
            <span className="font-medium text-heading">
              {results.effectiveRate.toFixed(2)}%
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted">Monthly Tax</span>
            <span className="font-medium text-heading">
              {formatCurrency(results.monthlyTax)}
            </span>
          </div>
          <div className="flex justify-between border-t border-primary/20 pt-3 text-base sm:col-span-2">
            <span className="font-semibold text-heading">Annual Property Tax</span>
            <span className="text-xl font-bold text-primary">
              {formatCurrency(results.annualTax)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
