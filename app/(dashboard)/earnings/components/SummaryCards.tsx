import {
  BarChart3,
  Wallet,
  Clock,
  Landmark,
  ArrowRight,
  Info,
} from "lucide-react";
import styles from "../earnings.module.css";
import { EarningsSummary, formatPeso } from "../earningsData";

interface SummaryCardsProps {
  summary: EarningsSummary;
}

export default function SummaryCards({ summary }: SummaryCardsProps) {
  return (
    <div className={styles.summaryGrid}>
      <div className={styles.card}>
        <div className={styles.cardTopRow}>
          <span className={styles.cardLabel}>
            Total Earnings
            <Info
              size={13}
              aria-label='All time earnings from every completed task'
            />
          </span>
          <div className={`${styles.cardIcon} ${styles.iconBlue}`}>
            <BarChart3 size={18} />
          </div>
        </div>
        <span className={styles.cardValue}>
          {formatPeso(summary.totalEarnings)}
        </span>
        <span className={styles.cardFootnote}>All time earnings</span>
      </div>

      <div className={styles.card}>
        <div className={styles.cardTopRow}>
          <span className={styles.cardLabel}>
            Available to Withdraw
            <Info
              size={13}
              aria-label='Funds cleared from escrow and ready to transfer'
            />
          </span>
          <div className={`${styles.cardIcon} ${styles.iconGreen}`}>
            <Wallet size={18} />
          </div>
        </div>
        <span className={styles.cardValue}>
          {formatPeso(summary.availableToWithdraw)}
        </span>
        <button className={`${styles.cardLink} ${styles.green}`}>
          Withdraw Now <ArrowRight size={14} />
        </button>
      </div>

      <div className={styles.card}>
        <div className={styles.cardTopRow}>
          <span className={styles.cardLabel}>
            Pending Earnings
            <Info
              size={13}
              aria-label='From active & completed tasks awaiting client approval'
            />
          </span>
          <div className={`${styles.cardIcon} ${styles.iconOrange}`}>
            <Clock size={18} />
          </div>
        </div>
        <span className={styles.cardValue}>
          {formatPeso(summary.pendingEarnings)}
        </span>
        <button className={`${styles.cardLink} ${styles.orange}`}>
          View Details <ArrowRight size={14} />
        </button>
      </div>

      <div className={styles.card}>
        <div className={styles.cardTopRow}>
          <span className={styles.cardLabel}>
            Withdrawn
            <Info
              size={13}
              aria-label='Total amount transferred out to your account so far'
            />
          </span>
          <div className={`${styles.cardIcon} ${styles.iconPurple}`}>
            <Landmark size={18} />
          </div>
        </div>
        <span className={styles.cardValue}>
          {formatPeso(summary.withdrawn)}
        </span>
        <button className={`${styles.cardLink} ${styles.blue}`}>
          View History <ArrowRight size={14} />
        </button>
      </div>
    </div>
  );
}
