import MortgageCalculator from "./MortgageCalculator";
import PropertyTaxCalculator from "./PropertyTaxCalculator";
import ROICalculator from "./ROICalculator";
import AffordabilityCalculator from "./AffordabilityCalculator";

const calculatorComponents = {
  mortgage: MortgageCalculator,
  "property-tax": PropertyTaxCalculator,
  roi: ROICalculator,
  affordability: AffordabilityCalculator,
};

export default function CalculatorWidget({ slug }) {
  const Component = calculatorComponents[slug];

  if (!Component) {
    return (
      <div className="card text-center text-muted">
        Calculator not found.
      </div>
    );
  }

  return (
    <div className="card">
      <Component />
    </div>
  );
}
