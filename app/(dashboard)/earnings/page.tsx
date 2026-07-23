import Image from "next/image";
import { Wallet } from "lucide-react";
import styles from "./earnings.module.css";
import {
  earningsSummary,
  monthlyStats,
  chartData,
  recentTransactions,
  activeTasks,
} from "./earningsData";
import SummaryCards from "./components/SummaryCards";
import HowYouGetPaid from "./components/HowYouGetPaid";
import EarningsChart from "./components/EarningsChart";
import RecentTransactions from "./components/RecentTransactions";
import ActiveTasks from "./components/ActiveTasks";

export default function EarningsPage() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.headerLeft}>
          <div className={styles.headerIcon}>
            <Wallet size={24} />
          </div>
          <div>
            <h1 className={styles.headerTitle}>My Earnings</h1>
            <p className={styles.headerSubtitle}>
              Track your earnings, withdrawals, and payment history.
            </p>
          </div>
        </div>

        <Image
          src='/illustration/walletImg.png'
          alt='Dashboard Illustration'
          width={500}
          height={300}
          priority
          className={styles.illustration}
          style={{ width: "auto", height: "auto" }}
        />
      </header>

      <SummaryCards summary={earningsSummary} />

      <HowYouGetPaid />

      <div className={styles.contentGrid}>
        <EarningsChart
          data={chartData}
          thisMonth={monthlyStats.thisMonth}
          lastMonth={monthlyStats.lastMonth}
          changePercent={monthlyStats.changePercent}
        />
        <RecentTransactions transactions={recentTransactions} />
      </div>

      <ActiveTasks
        tasks={activeTasks}
        pendingEarnings={earningsSummary.pendingEarnings}
      />
    </div>
  );
}
