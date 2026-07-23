import { Fragment } from "react";
import {
  ShieldCheck,
  UserRound,
  ClipboardCheck,
  ImageIcon,
  ArrowRight,
  ChevronRight,
} from "lucide-react";
import styles from "../earnings.module.css";

const STEPS = [
  {
    icon: UserRound,
    title: "1. Client pays",
    description: "The money is held in escrow",
  },
  {
    icon: ClipboardCheck,
    title: "2. You complete the task",
    description: "Submit your work for review",
  },
  {
    icon: ImageIcon,
    title: "3. Client approves",
    description: "Payment is released to you",
  },
  {
    icon: ShieldCheck,
    title: "4. Withdraw",
    description: "Transfer your earnings to your account",
  },
];

export default function HowYouGetPaid() {
  return (
    <section className={styles.paidSection}>
      <div>
        <h2 className={styles.paidHeading}>How you get paid</h2>
        <div className={styles.stepsRow}>
          {STEPS.map((step, index) => (
            <Fragment key={step.title}>
              <div className={styles.step}>
                <div className={styles.stepIcon}>
                  <step.icon size={18} />
                </div>
                <div>
                  <div className={styles.stepTitle}>{step.title}</div>
                  <div className={styles.stepDescription}>
                    {step.description}
                  </div>
                </div>
              </div>
              {index < STEPS.length - 1 && (
                <ChevronRight className={styles.stepArrow} size={18} />
              )}
            </Fragment>
          ))}
        </div>
      </div>

      <div className={styles.safetyCard}>
        <ShieldCheck size={20} color='var(--color-blue)' />
        <span className={styles.safetyTitle}>Your safety is our priority.</span>
        <p className={styles.safetyText}>
          Payments are secured with escrow to protect both you and the client.
        </p>
        <button className={styles.safetyLink}>
          Learn more about escrow{" "}
          <ArrowRight size={13} style={{ display: "inline" }} />
        </button>
      </div>
    </section>
  );
}
