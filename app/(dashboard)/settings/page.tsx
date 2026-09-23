import {
  User,
  Mail,
  Lock,
  Bell,
  ShieldCheck,
  Eye,
  LogOut,
  Trash2,
  ChevronRight,
} from "lucide-react";
import styles from "./Settings.module.css";

interface SettingsRow {
  icon: React.ElementType;
  title: string;
  description: string;
  danger?: boolean;
}

interface SettingsSection {
  icon: React.ElementType;
  title: string;
  description: string;
  rows: SettingsRow[];
}

const sections: SettingsSection[] = [
  {
    icon: User,
    title: "Account",
    description: "Manage your personal information and account security.",
    rows: [
      {
        icon: User,
        title: "Personal Information",
        description: "Update your name, profile picture, and other details.",
      },
      {
        icon: Mail,
        title: "Email Address",
        description: "View and update your email address.",
      },
      {
        icon: Lock,
        title: "Change Password",
        description: "Update your password to keep your account secure.",
      },
    ],
  },
  {
    icon: Bell,
    title: "Notifications",
    description: "Choose how and when you want to be notified.",
    rows: [
      {
        icon: Bell,
        title: "Notification Preferences",
        description: "Manage your in-app and email notification preferences.",
      },
    ],
  },
  {
    icon: ShieldCheck,
    title: "Privacy & Security",
    description: "Manage your privacy settings and keep your account secure.",
    rows: [
      {
        icon: Eye,
        title: "Profile Visibility",
        description: "Choose who can see your profile and information.",
      },
      {
        icon: Lock,
        title: "Two-Factor Authentication",
        description: "Add an extra layer of security to your account.",
      },
    ],
  },
];

export default function SettingsPage() {
  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>Settings</h1>
        <p className={styles.subtitle}>Manage your account and preferences.</p>
      </div>

      {sections.map((section) => (
        <div className={styles.card} key={section.title}>
          <div className={styles.sectionHeader}>
            <div className={styles.iconWrap}>
              <section.icon size={20} />
            </div>
            <div>
              <h2 className={styles.sectionTitle}>{section.title}</h2>
              <p className={styles.sectionDescription}>{section.description}</p>
            </div>
          </div>

          {section.rows.map((row) => (
            <button className={styles.row} key={row.title} type='button'>
              <div className={styles.iconWrap}>
                <row.icon size={18} />
              </div>
              <div className={styles.rowText}>
                <h3 className={styles.rowTitle}>{row.title}</h3>
                <p className={styles.rowDescription}>{row.description}</p>
              </div>
              <ChevronRight size={18} className={styles.chevron} />
            </button>
          ))}
        </div>
      ))}

      <div className={styles.card}>
        <button className={styles.row} type='button'>
          <div className={styles.iconWrap}>
            <LogOut size={18} />
          </div>
          <div className={styles.rowText}>
            <h3 className={styles.rowTitle}>Log Out</h3>
            <p className={styles.rowDescription}>
              Sign out of your account from this device.
            </p>
          </div>
          <ChevronRight size={18} className={styles.chevron} />
        </button>
      </div>

      <button className={`${styles.card} ${styles.dangerRow}`} type='button'>
        <div className={styles.dangerIconWrap}>
          <Trash2 size={18} />
        </div>
        <div className={styles.rowText}>
          <h3 className={styles.dangerTitle}>Delete Account</h3>
          <p className={styles.dangerDescription}>
            Permanently delete your account and all of your data.
          </p>
        </div>
        <ChevronRight size={18} className={styles.dangerChevron} />
      </button>
    </div>
  );
}
