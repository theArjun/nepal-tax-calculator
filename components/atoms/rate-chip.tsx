import { cn } from "@/lib/utils";

interface RateChipProps {
  /** Rate value, or "ssf" / "credit" for the special chips. */
  rate: number | "ssf" | "credit";
  /** The user's top marginal bracket — the only chip that takes the accent. */
  top?: boolean;
  children: React.ReactNode;
}

// Index of the highest slab that holds any income (the marginal bracket).
export function topSlabIndex(slabs: { i: number; amount: number }[]): number {
  const filled = slabs.filter((s) => s.amount > 0);
  return filled.length ? filled[filled.length - 1].i : -1;
}

export function RateChip({ rate, top, children }: RateChipProps) {
  return (
    <span className={cn("rate-chip", top && "is-top")} data-rate={String(rate)}>
      {children}
    </span>
  );
}
