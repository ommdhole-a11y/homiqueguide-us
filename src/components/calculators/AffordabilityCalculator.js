"use client";

import { useState, useMemo } from "react";
import { formatCurrency } from "@/lib/utils";

export default function AffordabilityCalculator() {
  const [annualIncome, setAnnualIncome] = useState("");
  const [monthlyDebts, setMonthlyDebts] = useState("");
  const [downPayment, setDownPayment] = useState("");
  const [interestRate, setInterestRate] = useState(7.15);
  const [loanTerm, setLoanTerm] = useState(30);
  const [dtiRatio, setDtiRatio] = useState(36);

  const results = useMemo(() => {
    const monthlyIncome = annualIncome / 12;
    const maxMonthlyPayment = monthlyIncome * (dtiRatio / 100) - monthlyDebts;
    const monthlyRate = interestRate / 100 / 12;
    const numPayments = loanTerm * 12;

    let maxLoanAmount = 0;
    if (monthlyRate > 0 && maxMonthlyPayment > 0) {
      maxLoanAmount =
        (maxMonthlyPayment * (Math.pow(1 + monthlyRate, numPayments) - 1)) /
        (monthlyRate * Math.pow(1 + monthlyRate, numPayments));
    } else if (maxMonthlyPayment > 0) {
      maxLoanAmount = maxMonthlyPayment * numPayments;
    }

    const maxHomePrice = maxLoanAmount + Number(downPayment);
    const actualDTI =
      monthlyIncome > 0
        ? ((maxMonthlyPayment + Number(monthlyDebts)) / monthlyIncome) * 100
        : 0;

    return {
      maxMonthlyPayment: Math.max(0, maxMonthlyPayment),
      maxLoanAmount: Math.max(0, maxLoanAmount),
      maxHomePrice: Math.max(0, maxHomePrice),
      actualDTI,
    };
  }, [annualIncome, monthlyDebts, downPayment, interestRate, loanTerm, dtiRatio]);

  return (
    <div className="space-y-6">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="label-field">Annual Household Income</label>
          <input
            type="number"
            className="input-field"
            value={annualIncome}
            onChange={(e) => setAnnualIncome(e.target.value === "" ? "" : Number(e.target.value))}
            min={0}
          />
        </div>
        <div>
          <label className="label-field">Monthly Debt Payments</label>
          <input
            type="number"
            className="input-field"
            value={monthlyDebts}
            onChange={(e) => setMonthlyDebts(e.target.value === "" ? "" : Number(e.target.value))}
            min={0}
          />
        </div>
        <div>
          <label className="label-field">Down Payment Saved</label>
          <input
            type="number"
            className="input-field"
            value={downPayment}
            onChange={(e) => setDownPayment(e.target.value === "" ? "" : Number(e.target.value))}
            min={0}
          />
        </div>
        <div>
          <label className="label-field">Interest Rate (%)</label>
          <input
            type="number"
            className="input-field"
            value={interestRate}
            onChange={(e) => setInterestRate(e.target.value === "" ? "" : Number(e.target.value))}
            min={0}
            step={0.1}
          />
        </div>
        <div>
          <label className="label-field">Loan Term (years)</label>
          <select
            className="input-field"
            value={loanTerm}
            onChange={(e) => setLoanTerm(e.target.value === "" ? "" : Number(e.target.value))}
          >
            <option value={15}>15 years</option>
            <option value={20}>20 years</option>
            <option value={30}>30 years</option>
          </select>
        </div>
        <div>
          <label className="label-field">Max DTI Ratio (%)</label>
          <input
            type="number"
            className="input-field"
            value={dtiRatio}
            onChange={(e) => setDtiRatio(e.target.value === "" ? "" : Number(e.target.value))}
            min={20}
            max={50}
          />
        </div>
      </div>

      <div className="rounded-xl bg-primary-light p-6">
        <h3 className="text-lg font-semibold text-heading">Affordability Estimate</h3>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted">Max Monthly Payment</span>
            <span className="font-medium text-heading">
              {formatCurrency(results.maxMonthlyPayment)}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted">Max Loan Amount</span>
            <span className="font-medium text-heading">
              {formatCurrency(results.maxLoanAmount)}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted">Debt-to-Income Ratio</span>
            <span className="font-medium text-heading">
              {results.actualDTI.toFixed(1)}%
            </span>
          </div>
          <div className="flex justify-between border-t border-primary/20 pt-3 text-base sm:col-span-2">
            <span className="font-semibold text-heading">Maximum Home Price</span>
            <span className="text-xl font-bold text-primary">
              {formatCurrency(results.maxHomePrice)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
