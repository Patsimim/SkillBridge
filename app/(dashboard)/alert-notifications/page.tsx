"use client";

import { useMemo, useState } from "react";
import {
  Check,
  Mail,
  CheckCircle2,
  Clock,
  MessageSquare,
  ClipboardCheck,
  Wallet,
  CalendarClock,
  Info,
  ChevronDown,
} from "lucide-react";
import styles from "./alertnotifications.module.css";

/* ---------- Types & data ---------- */

type Category = "all" | "unread" | "tasks" | "payments" | "messages" | "system";

type IconVariant = "purple" | "green" | "orange" | "blue" | "gray";
type ActionVariant = "purple" | "green" | "orange" | "blue" | "gray";

interface NotificationItem {
  id: string;
  icon: typeof Mail;
  iconVariant: IconVariant;
  title: string;
  description: string;
  timestamp: string;
  unread: boolean;
  actionLabel: string;
  actionVariant: ActionVariant;
  category: Exclude<Category, "all" | "unread">;
}

interface NotificationGroup {
  date: string;
  items: NotificationItem[];
}

const GROUPS: NotificationGroup[] = [
  {
    date: "Today",
    items: [
      {
        id: "n1",
        icon: Mail,
        iconVariant: "purple",
        title: "New request received",
        description: "John M. requested help with Math Tutoring.",
        timestamp: "2m ago",
        unread: true,
        actionLabel: "View Request",
        actionVariant: "purple",
        category: "tasks",
      },
      {
        id: "n2",
        icon: CheckCircle2,
        iconVariant: "green",
        title: "Payment released",
        description:
          '₱850.00 has been added to your Earnings for "Essay Writing Help".',
        timestamp: "1h ago",
        unread: true,
        actionLabel: "View Earnings",
        actionVariant: "green",
        category: "payments",
      },
      {
        id: "n3",
        icon: Clock,
        iconVariant: "orange",
        title: "Revision requested",
        description:
          "Patricia L. requested revisions for your Canva Presentation task.",
        timestamp: "3h ago",
        unread: true,
        actionLabel: "Open Task",
        actionVariant: "orange",
        category: "tasks",
      },
    ],
  },
  {
    date: "Yesterday",
    items: [
      {
        id: "n4",
        icon: MessageSquare,
        iconVariant: "purple",
        title: "New message",
        description: "Kristine D. sent you a message.",
        timestamp: "Yesterday, 8:45 PM",
        unread: true,
        actionLabel: "Open Chat",
        actionVariant: "purple",
        category: "messages",
      },
      {
        id: "n5",
        icon: ClipboardCheck,
        iconVariant: "blue",
        title: "Task accepted",
        description:
          'Your proposal for "Data Encoding" was accepted by Michael T.',
        timestamp: "Yesterday, 4:30 PM",
        unread: false,
        actionLabel: "View Task",
        actionVariant: "blue",
        category: "tasks",
      },
      {
        id: "n6",
        icon: CheckCircle2,
        iconVariant: "green",
        title: "Task completed",
        description:
          'Your task "Lab Report Analysis" has been marked as completed.',
        timestamp: "Yesterday, 11:20 AM",
        unread: false,
        actionLabel: "View Task",
        actionVariant: "green",
        category: "tasks",
      },
    ],
  },
  {
    date: "May 5, 2025",
    items: [
      {
        id: "n7",
        icon: Wallet,
        iconVariant: "green",
        title: "Withdrawal successful",
        description: "₱2,000.00 was transferred to your GCash (****1234).",
        timestamp: "May 5, 2025, 7:15 PM",
        unread: false,
        actionLabel: "View Receipt",
        actionVariant: "green",
        category: "payments",
      },
    ],
  },
  {
    date: "May 4, 2025",
    items: [
      {
        id: "n8",
        icon: CalendarClock,
        iconVariant: "orange",
        title: "Task deadline reminder",
        description: 'The deadline for "Math Tutoring Session" is tomorrow.',
        timestamp: "May 4, 2025, 10:00 AM",
        unread: true,
        actionLabel: "Open Task",
        actionVariant: "orange",
        category: "tasks",
      },
    ],
  },
  {
    date: "May 3, 2025",
    items: [
      {
        id: "n9",
        icon: Info,
        iconVariant: "gray",
        title: "System update",
        description: "We've updated our Terms of Service.",
        timestamp: "May 3, 2025, 9:00 AM",
        unread: false,
        actionLabel: "View Details",
        actionVariant: "gray",
        category: "system",
      },
    ],
  },
];

const ALL_ITEMS = GROUPS.flatMap((g) => g.items);

const TABS: { id: Category; label: string; count: number }[] = [
  { id: "all", label: "All", count: ALL_ITEMS.length },
  {
    id: "unread",
    label: "Unread",
    count: ALL_ITEMS.filter((i) => i.unread).length,
  },
  {
    id: "tasks",
    label: "Tasks",
    count: ALL_ITEMS.filter((i) => i.category === "tasks").length,
  },
  {
    id: "payments",
    label: "Payments",
    count: ALL_ITEMS.filter((i) => i.category === "payments").length,
  },
  {
    id: "messages",
    label: "Messages",
    count: ALL_ITEMS.filter((i) => i.category === "messages").length,
  },
  {
    id: "system",
    label: "System",
    count: ALL_ITEMS.filter((i) => i.category === "system").length,
  },
];

/* ---------- Page ---------- */

export default function NotificationsPage() {
  const [activeTab, setActiveTab] = useState<Category>("all");
  const [readIds, setReadIds] = useState<Set<string>>(new Set());

  const markAllAsRead = () => {
    setReadIds(new Set(ALL_ITEMS.map((i) => i.id)));
  };

  const isUnread = (item: NotificationItem) =>
    item.unread && !readIds.has(item.id);

  const filteredGroups = useMemo(() => {
    return GROUPS.map((group) => ({
      date: group.date,
      items: group.items.filter((item) => {
        if (activeTab === "all") return true;
        if (activeTab === "unread") return isUnread(item);
        return item.category === activeTab;
      }),
    })).filter((group) => group.items.length > 0);
  }, [activeTab, readIds]);

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.headerTitle}>Notifications</h1>
          <p className={styles.headerSubtitle}>
            Stay updated on your tasks, messages, and payments.
          </p>
        </div>
        <button
          type='button'
          className={styles.markReadButton}
          onClick={markAllAsRead}
        >
          <Check size={15} />
          Mark all as read
        </button>
      </header>

      <div className={styles.tabsRow}>
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type='button'
            className={`${styles.tab} ${activeTab === tab.id ? styles.tabActive : ""}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
            <span
              className={`${styles.tabCount} ${activeTab === tab.id ? styles.tabCountActive : ""}`}
            >
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      <div className={styles.feed}>
        {filteredGroups.length === 0 ? (
          <div className={styles.emptyState}>
            <p>No notifications in this category.</p>
          </div>
        ) : (
          filteredGroups.map((group) => (
            <div key={group.date} className={styles.group}>
              <h2 className={styles.groupDate}>{group.date}</h2>

              <div className={styles.groupPanel}>
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const unread = isUnread(item);
                  return (
                    <div key={item.id} className={styles.notificationRow}>
                      <div
                        className={`${styles.notificationIcon} ${styles[item.iconVariant]}`}
                      >
                        <Icon size={18} />
                      </div>

                      <div className={styles.notificationMain}>
                        <div className={styles.notificationTitleRow}>
                          <span className={styles.notificationTitle}>
                            {item.title}
                          </span>
                          {unread && <span className={styles.unreadDot} />}
                        </div>
                        <p className={styles.notificationDescription}>
                          {item.description}
                        </p>
                      </div>

                      <div className={styles.notificationEnd}>
                        <span className={styles.notificationTime}>
                          {item.timestamp}
                        </span>
                        <button
                          type='button'
                          className={`${styles.actionButton} ${styles[`action-${item.actionVariant}`]}`}
                        >
                          {item.actionLabel}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))
        )}
      </div>

      {filteredGroups.length > 0 && (
        <div className={styles.loadMoreRow}>
          <button type='button' className={styles.loadMoreButton}>
            Load More
            <ChevronDown size={15} />
          </button>
        </div>
      )}
    </div>
  );
}
