export interface RecentActivity {
  id: number;
  to: string;
  body: string;
  subject: string;
  isPendingToSend: string;
  isSuccessToSend: string;
  errorMessage: string;
  projectName: string;
  lastSentOn: string;
  status: string;
}

export interface WeeklyOverview {
  emailsThisWeek: number;
  avgDailyEmails: number;
  successRate: number;
  weekTrend: number;
}

export interface DashboardData {
  userId: number;
  customerId: number;
  projectCount: number;
  templateCount: number;
  emailsSentToday: number;
  pendingEmails: number;
  failedEmails: number;
  projects: null | unknown[];
  recentActivity: RecentActivity[];
  deliveredPercent: number;
  pendingPercentVal: number;
  failedPercentVal: number;
  weeklyOverview: WeeklyOverview;
}

export interface DashboardResponse {
  value: DashboardData;
  isSuccess: boolean;
  errorMessageKey: string;
  exceptionInfo: string;
}
