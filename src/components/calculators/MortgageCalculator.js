"use client";

import { useState, useMemo } from "react";
import { formatCurrency } from "@/lib/utils";

export default function MortgageCalculator() {
  const [homePrice, setHomePrice] = useState("");
  const [downPayment, setDownPayment] = useState("");
  const [interestRate, setInterestRate] = useState(7.15);
  const [loanTerm, setLoanTerm] = useState(30);
  const [propertyTax, setPropertyTax] = useState("");
  const [insurance, setInsurance] = useState("");

  const results = useMemo(() => {
    const principal = homePrice - downPayment;
    const monthlyRate = interestRate / 100 / 12;
    const numPayments = loanTerm * 12;

    let monthlyPI = 0;
    if (monthlyRate > 0) {
      monthlyPI =
        (principal * (monthlyRate * Math.pow(1 + monthlyRate, numPayments))) /
        (Math.pow(1 + monthlyRate, numPayments) - 1);
    } else {
      monthlyPI = principal / numPayments;
    }

    const monthlyTax = propertyTax / 12;
    const monthlyInsurance = insurance / 12;
    const totalMonthly = monthlyPI + monthlyTax + monthlyInsurance;
    const totalInterest = monthlyPI * numPayments - principal;

    return {
      monthlyPI,
      monthlyTax,
      monthlyInsurance,
      totalMonthly,
      totalInterest,
      principal,
    };
  }, [homePrice, downPayment, interestRate, loanTerm, propertyTax, insurance]);

  return (
    <div className="space-y-6">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="label-field">Home Price</label>
          <input
            type="number"
            className="input-field"
            value={homePrice}
            onChange={(e) => setHomePrice(e.target.value === "" ? "" : Number(e.target.value))}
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
          <label className="label-field">Annual Property Tax</label>
          <input
            type="number"
            className="input-field"
            value={propertyTax}
            onChange={(e) => setPropertyTax(e.target.value === "" ? "" : Number(e.target.value))}
            min={0}
          />
        </div>
        <div>
          <label className="label-field">Annual Insurance</label>
          <input
            type="number"
            className="input-field"
            value={insurance}
            onChange={(e) => setInsurance(e.target.value === "" ? "" : Number(e.target.value))}
            min={0}
          />
        </div>
      </div>

      <div className="rounded-xl bg-primary-light p-6">
        <h3 className="text-lg font-semibold text-heading">Monthly Payment Breakdown</h3>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted">Principal & Interest</span>
            <span className="font-medium text-heading">
              {formatCurrency(results.monthlyPI)}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted">Property Tax</span>
            <span className="font-medium text-heading">
              {formatCurrency(results.monthlyTax)}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-muted">Insurance</span>
            <span className="font-medium text-heading">
              {formatCurrency(results.monthlyInsurance)}
            </span>
          </div>
          <div className="flex justify-between border-t border-primary/20 pt-3 text-base sm:col-span-2">
            <span className="font-semibold text-heading">Total Monthly</span>
            <span className="text-xl font-bold text-primary">
              {formatCurrency(results.totalMonthly)}
            </span>
          </div>
        </div>
        <div className="mt-4 flex justify-between border-t border-primary/20 pt-3 text-sm">
          <span className="text-muted">Total Interest Over {loanTerm} Years</span>
          <span className="font-medium text-heading">
            {formatCurrency(results.totalInterest)}
          </span>
        </div>
      </div>
    </div>
  );
}
