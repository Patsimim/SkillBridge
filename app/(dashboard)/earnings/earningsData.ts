// Types & mock data for the Earnings page.
// Replace the mock arrays/objects below with real API calls when the
// earnings endpoints are ready — the shapes are already what the UI expects.

export interface EarningsSummary {
  totalEarnings: number;
  availableToWithdraw: number;
  pendingEarnings: number;
  withdrawn: number;
}

export interface ChartPoint {
  date: string; // e.g. "May 1"
  amount: number;
}

export type TransactionStatus = "Completed" | "Pending Review" | "Withdrawn";

export interface Transaction {
  id: string;
  title: string;
  subtitle: string;
  status: TransactionStatus;
  amount: number; // negative for withdrawals
  date: string;
  direction: "in" | "out";
}

export type TaskStatus = "Submitted" | "In Progress";

export interface ActiveTask {
  id: string;
  title: string;
  icon: "design" | "data";
  client: {
    name: string;
    initials: string;
  };
  status: TaskStatus;
  dueDate: string;
  amount: number;
}

export function formatPeso(amount: number): string {
  const sign = amount < 0 ? "-" : "";
  return `${sign}₱${Math.abs(amount).toLocaleString("en-PH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export const earningsSummary: EarningsSummary = {
  totalEarnings: 12450.0,
  availableToWithdraw: 7300.0,
  pendingEarnings: 2500.0,
  withdrawn: 2650.0,
};

export const monthlyStats = {
  thisMonth: 4680.0,
  lastMonth: 3920.0,
  changePercent: 19.4,
};

export const chartData: ChartPoint[] = [
  { date: "May 1", amount: 180 },
  { date: "May 6", amount: 1150 },
  { date: "May 11", amount: 320 },
  { date: "May 16", amount: 1680 },
  { date: "May 21", amount: 400 },
  { date: "May 26", amount: 620 },
  { date: "May 31", amount: 980 },
];

export const recentTransactions: Transaction[] = [
  {
    id: "txn_1",
    title: "Task Payment",
    subtitle: "Website Design for John M.",
    status: "Completed",
    amount: 1250.0,
    date: "May 30, 2025",
    direction: "in",
  },
  {
    id: "txn_2",
    title: "Task Payment",
    subtitle: "Content Writing for Patricia L.",
    status: "Completed",
    amount: 850.0,
    date: "May 28, 2025",
    direction: "in",
  },
  {
    id: "txn_3",
    title: "Task Payment (Pending)",
    subtitle: "Data Entry for Kristine D.",
    status: "Pending Review",
    amount: 1500.0,
    date: "May 26, 2025",
    direction: "in",
  },
  {
    id: "txn_4",
    title: "Withdrawal to GCash",
    subtitle: "GCash **** 1234",
    status: "Withdrawn",
    amount: -2000.0,
    date: "May 25, 2025",
    direction: "out",
  },
  {
    id: "txn_5",
    title: "Task Payment",
    subtitle: "Logo Design for Michael T.",
    status: "Completed",
    amount: 730.0,
    date: "May 22, 2025",
    direction: "in",
  },
];

export const activeTasks: ActiveTask[] = [
  {
    id: "task_1",
    title: "Canva Presentation Design",
    icon: "design",
    client: { name: "John M.", initials: "JM" },
    status: "Submitted",
    dueDate: "May 31, 2025",
    amount: 850.0,
  },
  {
    id: "task_2",
    title: "Data Encoding",
    icon: "data",
    client: { name: "Kristine D.", initials: "KD" },
    status: "In Progress",
    dueDate: "Jun 2, 2025",
    amount: 650.0,
  },
];
