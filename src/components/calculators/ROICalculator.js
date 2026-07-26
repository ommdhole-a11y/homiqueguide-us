"use client";

import { useState, useMemo } from "react";
import { formatCurrency, formatPercent } from "@/lib/utils";

export default function ROICalculator() {
  const [purchasePrice, setPurchasePrice] = useState(300000);
  const [downPayment, setDownPayment] = useState(60000);
  const [monthlyRent, setMonthlyRent] = useState(2200);
  const [monthlyExpenses, setMonthlyExpenses] = useState(800);
  const [closingCosts, setClosingCosts] = useState(9000);
  const [appreciation, setAppreciation] = useState(3);

  const results = useMemo(() => {
    const totalInvestment = downPayment + closingCosts;
    const annualRent = monthlyRent * 12;
    const annualExpenses = monthlyExpenses * 12;
    const netOperatingIncome = annualRent - annualExpenses;
    const annualCashFlow = netOperatingIncome;
    const cashOnCashReturn =
      totalInvestment > 0 ? (annualCashFlow / totalInvestment) * 100 : 0;
    const capRate = purchasePrice > 0 ? (netOperatingIncome / purchasePrice) * 100 : 0;
    const annualAppreciation = purchasePrice * (appreciation / 100);
    const totalAnnualReturn = annualCashFlow + annualAppreciation;
    const totalROI =
      totalInvestment > 0 ? (totalAnnualReturn / totalInvestment) * 100 : 0;

    return {
      totalInvestment,
      annualCashFlow,
      cashOnCashReturn,
      capRate,
      annualAppreciation,
      totalROI,
    };
  }, [
    purchasePrice,
    downPayment,
    monthlyRent,
    monthlyExpenses,
    closingCosts,
    appreciation,
  ]);

  return (
    <div className="space-y-6">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="label-field">Purchase Price</label>
          <input
            type="number"
            className="input-field"
            value={purchasePrice}
            onChange={(e) => setPurchasePrice(Number(e.target.value))}
            min={0}
          />
        </div>
        <div>
          <label className="label-field">Down Payment</label>
          <input
            type="number"
            className="input-field"
            value={downPayment}
            onChange={(e) => setDownPayment(Number(e.target.value))}
            min={0}
          />
        </div>
        <div>
          <label className="label-field">Monthly Rent</label>
          <input
            type="number"
            className="input-field"
            value={monthlyRent}
            onChange={(e) => setMonthlyRent(Number(e.target.value))}
            min={0}
          />
        </div>
        <div>
          <label className="label-field">Monthly Expenses</label>
          <input
            type="number"
            className="input-field"
            value={monthlyExpenses}
            onChange={(e) => setMonthlyExpenses(Number(e.target.value))}
            min={0}
          />
        </div>
        <div>
          <label className="label-field">Closing Costs</label>
          <input
            type="number"
            className="input-field"
            value={closingCosts}
            onChange={(e) => setClosingCosts(Number(e.target.value))}
            min={0}
          />
        </div>
        <div>
          <label className="label-field">Annual Appreciation (%)</label>
          <input
            type="number"
            className="input-field"
            value={appreciation}
            onChange={(e) => setAppreciation(Number(e.target.value))}
            min={0}
            step={0.1}
          />
        </div>
      </div>

      <div className="rounded-xl bg-primary-light p-6">
        <h3 className="text-lg font-semibold text-heading">Investment Analysis</h3>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted">Total Investment</span>
            <span className="font-medium text-heading">
              {formatCurrency(results.totalInvestment)}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted">Annual Cash Flow</span>
            <span className="font-medium text-heading">
              {formatCurrency(results.annualCashFlow)}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted">Cash-on-Cash Return</span>
            <span className="font-medium text-heading">
              {formatPercent(results.cashOnCashReturn)}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted">Cap Rate</span>
            <span className="font-medium text-heading">
              {formatPercent(results.capRate)}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted">Annual Appreciation</span>
            <span className="font-medium text-heading">
              {formatCurrency(results.annualAppreciation)}
            </span>
          </div>
          <div className="flex justify-between border-t border-primary/20 pt-3 text-base sm:col-span-2">
            <span className="font-semibold text-heading">Total Annual ROI</span>
            <span className="text-xl font-bold text-primary">
              {formatPercent(results.totalROI)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
