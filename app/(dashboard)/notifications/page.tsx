"use client";

import { useState } from "react";
import {
  Bell,
  Mail,
  Moon,
  Sun,
  ClipboardList,
  MessageSquareMore,
  ListChecks,
  Wallet,
  Save,
  ChevronDown,
  Inbox,
} from "lucide-react";
import styles from "./notificationSetting.module.css";

/* ---------- Types & data ---------- */

interface InAppSetting {
  id: string;
  icon: typeof ClipboardList;
  iconVariant: "purple" | "blue" | "green" | "orange";
  title: string;
  description: string;
  enabled: boolean;
}

const INITIAL_IN_APP: InAppSetting[] = [
  {
    id: "task-requests",
    icon: Inbox,
    iconVariant: "purple",
    title: "New Task Requests",
    description: "Get notified when clients post new tasks.",
    enabled: true,
  },
  {
    id: "messages",
    icon: MessageSquareMore,
    iconVariant: "blue",
    title: "Messages",
    description: "Get notified when you receive a new message.",
    enabled: true,
  },
  {
    id: "task-updates",
    icon: ListChecks,
    iconVariant: "green",
    title: "Task Updates",
    description: "Get notified about task updates and changes.",
    enabled: true,
  },
  {
    id: "payments",
    icon: Wallet,
    iconVariant: "orange",
    title: "Payments",
    description: "Get notified about payments and withdrawals.",
    enabled: true,
  },
];

/* ---------- Small building blocks ---------- */

function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: () => void;
  label: string;
}) {
  return (
    <button
      type='button'
      role='switch'
      aria-checked={checked}
      aria-label={label}
      onClick={onChange}
      className={`${styles.toggle} ${checked ? styles.toggleOn : ""}`}
    >
      <span className={styles.toggleThumb} />
    </button>
  );
}

function TimeSelect({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon: React.ReactNode;
}) {
  return (
    <div className={styles.timeField}>
      <span className={styles.timeLabel}>{label}</span>
      <button type='button' className={styles.timeSelect}>
        {icon}
        <span>{value}</span>
        <ChevronDown size={15} className={styles.timeChevron} />
      </button>
    </div>
  );
}

/* ---------- Page ---------- */

export default function NotificationSettingsPage() {
  const [inAppSettings, setInAppSettings] = useState(INITIAL_IN_APP);
  const [emailEnabled, setEmailEnabled] = useState(true);

  const toggleInApp = (id: string) => {
    setInAppSettings((prev) =>
      prev.map((s) => (s.id === id ? { ...s, enabled: !s.enabled } : s)),
    );
  };

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.headerTitle}>Notification Settings</h1>
        <p className={styles.headerSubtitle}>
          Manage how you receive notifications.
        </p>
      </header>

      {/* In-App Notifications */}
      <section className={styles.panel}>
        <div className={styles.panelHeaderRow}>
          <div className={styles.panelIcon}>
            <Bell size={20} />
          </div>
          <div>
            <h2 className={styles.panelTitle}>In-App Notifications</h2>
            <p className={styles.panelSubtitle}>
              Receive notifications while using SkillBridgePH.
            </p>
          </div>
        </div>

        <div className={styles.settingList}>
          {inAppSettings.map((setting) => {
            const Icon = setting.icon;
            return (
              <div key={setting.id} className={styles.settingRow}>
                <Toggle
                  checked={setting.enabled}
                  onChange={() => toggleInApp(setting.id)}
                  label={setting.title}
                />
                <div
                  className={`${styles.settingIcon} ${styles[setting.iconVariant]}`}
                >
                  <Icon size={18} />
                </div>
                <div className={styles.settingText}>
                  <div className={styles.settingTitle}>{setting.title}</div>
                  <div className={styles.settingDescription}>
                    {setting.description}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Email Notifications */}
      <section className={styles.panel}>
        <div className={styles.panelHeaderRow}>
          <div className={styles.panelIcon}>
            <Mail size={20} />
          </div>
          <div>
            <h2 className={styles.panelTitle}>Email Notifications</h2>
            <p className={styles.panelSubtitle}>
              Receive important updates by email.
            </p>
          </div>
        </div>

        <div className={styles.settingList}>
          <div className={styles.settingRow}>
            <Toggle
              checked={emailEnabled}
              onChange={() => setEmailEnabled((v) => !v)}
              label='Receive important notifications via email'
            />
            <div className={styles.settingText}>
              <div className={styles.settingTitle}>
                Receive important notifications via email
              </div>
              <div className={styles.settingDescription}>
                Includes task requests, messages, and payment updates.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Hours */}
      <section className={styles.panel}>
        <div className={styles.panelHeaderRow}>
          <div className={styles.panelIcon}>
            <Moon size={20} />
          </div>
          <div>
            <h2 className={styles.panelTitle}>Quiet Hours</h2>
            <p className={styles.panelSubtitle}>
              We&rsquo;ll pause non-urgent notifications during this time.
            </p>
          </div>
        </div>

        <div className={styles.quietHoursRow}>
          <TimeSelect
            label='From'
            value='10:00 PM'
            icon={<Moon size={14} className={styles.timeIconMoon} />}
          />
          <TimeSelect
            label='To'
            value='7:00 AM'
            icon={<Sun size={14} className={styles.timeIconSun} />}
          />
        </div>

        <p className={styles.quietHoursNote}>
          You will still receive important notifications related to tasks and
          payments.
        </p>
      </section>

      <div className={styles.saveRow}>
        <button type='button' className={styles.saveButton}>
          <Save size={16} />
          Save Changes
        </button>
      </div>
    </div>
  );
}
