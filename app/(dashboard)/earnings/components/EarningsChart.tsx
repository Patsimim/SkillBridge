"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { ChevronDown } from "lucide-react";
import styles from "../earnings.module.css";
import { ChartPoint, formatPeso } from "../earningsData";

interface EarningsChartProps {
  data: ChartPoint[];
  thisMonth: number;
  lastMonth: number;
  changePercent: number;
}

interface ChartTooltipProps {
  active?: boolean;
  payload?: { value?: number }[];
  label?: string;
}

function ChartTooltip({ active, payload, label }: ChartTooltipProps) {
  if (!active || !payload?.length) return null;
  return (
    <div className={styles.chartTooltip}>
      <div className={styles.chartTooltipLabel}>{label}</div>
      <div className={styles.chartTooltipValue}>
        {formatPeso(payload[0].value as number)}
      </div>
    </div>
  );
}

function formatAxisTick(value: number) {
  return `₱${value.toLocaleString("en-PH")}`;
}

export default function EarningsChart({
  data,
  thisMonth,
  lastMonth,
  changePercent,
}: EarningsChartProps) {
  return (
    <div className={styles.panel}>
      <div className={styles.panelHeaderRow}>
        <h2 className={styles.panelTitle}>Earnings Overview</h2>
        <button className={styles.periodSelect}>
          This Month <ChevronDown size={14} />
        </button>
      </div>
      <p className={styles.panelSubtitle}>Your earnings summary for May 2025</p>

      <div className={styles.chartWrap}>
        <ResponsiveContainer width='100%' height='100%'>
          <AreaChart
            data={data}
            margin={{ top: 10, right: 8, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id='earningsFill' x1='0' y1='0' x2='0' y2='1'>
                <stop
                  offset='0%'
                  stopColor='var(--color-blue)'
                  stopOpacity={0.25}
                />
                <stop
                  offset='100%'
                  stopColor='var(--color-blue)'
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>
            <XAxis
              dataKey='date'
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 12, fill: "var(--color-text-light)" }}
            />
            <YAxis
              tickFormatter={formatAxisTick}
              tickLine={false}
              axisLine={false}
              width={64}
              tick={{ fontSize: 12, fill: "var(--color-text-light)" }}
            />
            <Tooltip content={<ChartTooltip />} />
            <Area
              type='monotone'
              dataKey='amount'
              stroke='var(--color-blue)'
              strokeWidth={2}
              fill='url(#earningsFill)'
              activeDot={{
                r: 5,
                fill: "var(--color-blue)",
                stroke: "var(--color-white)",
                strokeWidth: 2,
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className={styles.chartFooter}>
        <div className={styles.chartFooterItem}>
          <span className={styles.chartFooterLabel}>This Month</span>
          <span className={styles.chartFooterValue}>
            {formatPeso(thisMonth)}
          </span>
        </div>
        <div className={styles.chartFooterItem}>
          <span className={styles.chartFooterLabel}>Last Month</span>
          <span className={styles.chartFooterValue}>
            {formatPeso(lastMonth)}
          </span>
        </div>
        <div className={styles.chartFooterItem}>
          <span className={styles.chartFooterLabel}>Change</span>
          <span className={`${styles.chartFooterValue} ${styles.positive}`}>
            ↑ {changePercent}%
          </span>
        </div>
      </div>
    </div>
  );
}
