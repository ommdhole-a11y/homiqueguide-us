"use client";

import { useState, useMemo } from "react";
import { formatCurrency, formatPercent } from "@/lib/utils";

export default function ROICalculator() {
  const [purchasePrice, setPurchasePrice] = useState("");
  const [downPayment, setDownPayment] = useState("");
  const [monthlyRent, setMonthlyRent] = useState("");
  const [monthlyExpenses, setMonthlyExpenses] = useState("");
  const [closingCosts, setClosingCosts] = useState("");
  const [interestRate, setInterestRate] = useState("");
  const [appreciation, setAppreciation] = useState("");

  const results = useMemo(() => {
    const totalInvestment = Number(downPayment) + Number(closingCosts);
    const annualRent = monthlyRent * 12;
    const annualExpenses = monthlyExpenses * 12;
    const netOperatingIncome = annualRent - annualExpenses;
    // Mortgage: the price less the down payment, over 30 years.
    const loan = Math.max(0, purchasePrice - downPayment);
    const rate = interestRate / 1200;
    const annualMortgage = interestRate === "" ? 0 : rate > 0 ? ((loan * rate) / (1 - Math.pow(1 + rate, -360))) * 12 : loan / 30;
    const annualCashFlow = netOperatingIncome - annualMortgage;
    const cashOnCashReturn =
      totalInvestment > 0 ? (annualCashFlow / totalInvestment) * 100 : 0;
    const capRate = purchasePrice > 0 ? (netOperatingIncome / purchasePrice) * 100 : 0;
    const annualAppreciation = purchasePrice * (appreciation / 100);
    const totalAnnualReturn = annualCashFlow + annualAppreciation;
    const totalROI =
      totalInvestment > 0 ? (totalAnnualReturn / totalInvestment) * 100 : 0;

    return {
      totalInvestment,
      annualMortgage,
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
    interestRate,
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
            onChange={(e) => setPurchasePrice(e.target.value === "" ? "" : Number(e.target.value))}
            min={0}
          />
        </div>
        <div>
          <label className="label-field">Down Payment</label>
          <input
            type="number"
            className="input-field"
            value={downPayment}
            onChange={(e) => setDownPayment(e.target.value === "" ? "" : Number(e.target.value))}
            min={0}
          />
        </div>
        <div>
          <label className="label-field">Monthly Rent</label>
          <input
            type="number"
            className="input-field"
            value={monthlyRent}
            onChange={(e) => setMonthlyRent(e.target.value === "" ? "" : Number(e.target.value))}
            min={0}
          />
        </div>
        <div>
          <label className="label-field">Monthly Expenses (without the mortgage)</label>
          <input
            type="number"
            className="input-field"
            value={monthlyExpenses}
            onChange={(e) => setMonthlyExpenses(e.target.value === "" ? "" : Number(e.target.value))}
            min={0}
          />
        </div>
        <div>
          <label className="label-field">Closing Costs</label>
          <input
            type="number"
            className="input-field"
            value={closingCosts}
            onChange={(e) => setClosingCosts(e.target.value === "" ? "" : Number(e.target.value))}
            min={0}
          />
        </div>
        <div>
          <label className="label-field">Mortgage Rate (%), 30 years</label>
          <input
            type="number"
            className="input-field"
            value={interestRate}
            onChange={(e) => setInterestRate(e.target.value === "" ? "" : Number(e.target.value))}
            min={0}
            step={0.01}
          />
        </div>
        <div>
          <label className="label-field">Annual Appreciation (%)</label>
          <input
            type="number"
            className="input-field"
            value={appreciation}
            onChange={(e) => setAppreciation(e.target.value === "" ? "" : Number(e.target.value))}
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
            <span className="text-muted">Annual Mortgage Payments</span>
            <span className="font-medium text-heading">
              {formatCurrency(results.annualMortgage)}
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
