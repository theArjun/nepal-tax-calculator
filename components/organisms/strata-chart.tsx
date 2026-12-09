"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { useI18n } from "@/i18n/provider";
import { fmtNum } from "@/lib/format";
import type { CalcResult } from "@/lib/types";
import { Card } from "@/components/ui/card";
import { Gauge } from "@/components/molecules/gauge";
import { topSlabIndex } from "@/components/atoms/rate-chip";

export function StrataChart({
  result,
  trigger,
}: {
  result: CalcResult;
  trigger: number;
}) {
  const { t } = useI18n();
  const maxAmount = Math.max(...result.taxBySlabs.map((s) => s.amount), 1);
  const top = topSlabIndex(result.taxBySlabs);

  // Bars grow from the baseline on each calculation (scaleY, so no layout animation).
  const [grown, setGrown] = useState(false);
  useEffect(() => {
    setGrown(false);
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setGrown(true)));
    return () => cancelAnimationFrame(id);
  }, [trigger]);

  return (
    <Card>
      <div className="subhead">
        <h3>{t("str.title")}</h3>
        <span className="meta">{t("str.meta")}</span>
      </div>
      <p className="strata-note">{t("str.note")}</p>
      <div className="strata-grid">
        {result.taxBySlabs.map((slab) => {
          const heightPct = slab.amount > 0 ? Math.max(2, (slab.amount / maxAmount) * 100) : 0;
          return (
            <div
              key={slab.i}
              className={cn("stratum", slab.amount === 0 && "is-empty", slab.i === top && "is-top")}
            >
              <div className="stratum-track">
                <div
                  className="stratum-bar"
                  style={{ height: `${heightPct}%`, transform: `scaleY(${grown ? 1 : 0})` }}
                />
              </div>
              <div className="stratum-rate">{slab.rate}%</div>
              <div className="stratum-amount">{slab.amount > 0 ? fmtNum(slab.amount) : "—"}</div>
            </div>
          );
        })}
      </div>

      <Gauge label={t("str.gauge")} value={result.effectiveTaxRate} trigger={trigger} />
    </Card>
  );
}
