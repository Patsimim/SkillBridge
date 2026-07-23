import { PenLine, Sheet, ShieldCheck } from "lucide-react";
import styles from "../earnings.module.css";
import { ActiveTask, TaskStatus, formatPeso } from "../earningsData";

const BADGE_CLASS: Record<TaskStatus, string> = {
  Submitted: styles.badgeSubmitted,
  "In Progress": styles.badgeInProgress,
};

const TASK_ICON = {
  design: PenLine,
  data: Sheet,
} as const;

interface ActiveTasksProps {
  tasks: ActiveTask[];
  pendingEarnings: number;
}

export default function ActiveTasks({
  tasks,
  pendingEarnings,
}: ActiveTasksProps) {
  return (
    <section className={styles.tasksSection}>
      <div className={styles.panel}>
        <div className={styles.panelHeaderRow}>
          <div>
            <h2 className={styles.panelTitle}>Active & Pending Tasks</h2>
            <p className={styles.panelSubtitle} style={{ marginBottom: 0 }}>
              Earnings from these tasks will be available once approved.
            </p>
          </div>
          <a className={styles.panelLink} href='#'>
            View All Tasks
          </a>
        </div>

        <div className={styles.tasksTableWrap}>
          <table className={styles.tasksTable}>
            <thead>
              <tr>
                <th>Task</th>
                <th>Client</th>
                <th>Status</th>
                <th>Due Date</th>
                <th>Amount</th>
              </tr>
            </thead>
            <tbody>
              {tasks.map((task) => {
                const Icon = TASK_ICON[task.icon];
                return (
                  <tr key={task.id}>
                    <td>
                      <div className={styles.taskTitleCell}>
                        <div
                          className={`${styles.taskIcon} ${styles[task.icon]}`}
                        >
                          <Icon size={16} />
                        </div>
                        {task.title}
                      </div>
                    </td>
                    <td>
                      <div className={styles.clientCell}>
                        <div className={styles.clientAvatar}>
                          {task.client.initials}
                        </div>
                        {task.client.name}
                      </div>
                    </td>
                    <td>
                      <span
                        className={`${styles.badge} ${BADGE_CLASS[task.status]}`}
                      >
                        {task.status}
                      </span>
                    </td>
                    <td>{task.dueDate}</td>
                    <td className={styles.taskAmount}>
                      {formatPeso(task.amount)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className={styles.pendingPanel}>
        <div className={styles.pendingIcon}>
          <ShieldCheck size={20} />
        </div>
        <span className={styles.pendingLabel}>Pending Earnings</span>
        <span className={styles.pendingValue}>
          {formatPeso(pendingEarnings)}
        </span>
        <p className={styles.pendingFootnote}>
          Total from active & completed tasks waiting for approval
        </p>
      </div>
    </section>
  );
}
