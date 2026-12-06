import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { checkoutConfig } from "@/config/checkout";
import { cn } from "@/lib/utils";

type SubscribeCtaProps = {
  className?: string;
  buttonClassName?: string;
  /** Compact note for calculator side panels; full card is the default. */
  variant?: "card" | "inline";
};

export function SubscribeCta({ className, buttonClassName, variant = "card" }: SubscribeCtaProps) {
  const checkoutHref = checkoutConfig.checkoutUrl;

  if (variant === "inline") {
    return (
      <p className={cn("text-xs leading-5 text-muted-foreground", className)}>
        Optional paid plan:{" "}
        <Link href="/pricing" className="text-pine underline">
          {checkoutConfig.productName}
        </Link>{" "}
        at {checkoutConfig.priceLabel}/month. Screening calculators stay free.
      </p>
    );
  }

  return (
    <aside className={cn("rounded-2xl border bg-card p-5", className)}>
      <p className="font-mono text-xs tracking-[0.16em] text-pine uppercase">Optional subscription</p>
      <h2 className="mt-2 text-xl">{checkoutConfig.productName}</h2>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">
        {checkoutConfig.billingSummary} Checkout is hosted by Waffo. The screening calculators on this site stay free
        to use without a subscription.
      </p>
      <p className="mt-3 text-2xl font-medium">
        {checkoutConfig.priceLabel}
        <span className="text-base font-normal text-muted-foreground"> / month</span>
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <a
          href={checkoutHref}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(buttonVariants(), "h-11 px-4", buttonClassName)}
        >
          Subscribe on Waffo
        </a>
        <Link href="/pricing" className={cn(buttonVariants({ variant: "outline" }), "h-11 px-4")}>
          Pricing details
        </Link>
      </div>
    </aside>
  );
}
