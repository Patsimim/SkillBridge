import { ArrowDownToLine, ArrowUpFromLine } from "lucide-react";
import styles from "../earnings.module.css";
import { Transaction, TransactionStatus, formatPeso } from "../earningsData";

const BADGE_CLASS: Record<TransactionStatus, string> = {
  Completed: styles.badgeCompleted,
  "Pending Review": styles.badgePendingReview,
  Withdrawn: styles.badgeWithdrawn,
};

interface RecentTransactionsProps {
  transactions: Transaction[];
}

export default function RecentTransactions({
  transactions,
}: RecentTransactionsProps) {
  return (
    <div className={styles.panel}>
      <div className={styles.panelHeaderRow}>
        <h2 className={styles.panelTitle}>Recent Transactions</h2>
        <a className={styles.panelLink} href='#'>
          View All
        </a>
      </div>

      <div className={styles.transactionList}>
        {transactions.map((txn) => (
          <div className={styles.transactionRow} key={txn.id}>
            <div
              className={`${styles.transactionIcon} ${
                txn.direction === "in" ? styles.in : styles.out
              }`}
            >
              {txn.direction === "in" ? (
                <ArrowDownToLine size={16} />
              ) : (
                <ArrowUpFromLine size={16} />
              )}
            </div>

            <div className={styles.transactionMain}>
              <div className={styles.transactionTitle}>{txn.title}</div>
              <div className={styles.transactionSubtitle}>{txn.subtitle}</div>
            </div>

            <div className={styles.transactionStatus}>
              <span className={`${styles.badge} ${BADGE_CLASS[txn.status]}`}>
                {txn.status}
              </span>
            </div>

            <div className={styles.transactionEnd}>
              <span
                className={
                  txn.amount < 0 ? styles.amountNegative : styles.amountPositive
                }
              >
                {txn.amount < 0 ? "" : "+"}
                {formatPeso(txn.amount)}
              </span>
              <span className={styles.transactionDate}>{txn.date}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
