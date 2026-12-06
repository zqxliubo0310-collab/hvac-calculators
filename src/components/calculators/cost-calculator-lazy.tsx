import { Suspense, type ComponentProps } from "react";
import { CostCalculator } from "@/components/calculators/cost-calculator";

export function CostCalculatorBoundary(props: ComponentProps<typeof CostCalculator>) {
  return (
    <Suspense
      fallback={
        <div className="rounded-2xl border bg-card p-5 text-sm text-muted-foreground">Loading cost calculator…</div>
      }
    >
      <CostCalculator {...props} />
    </Suspense>
  );
}
