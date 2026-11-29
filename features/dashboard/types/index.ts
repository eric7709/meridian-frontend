// Dashboard: every type this feature exposes.

/** DashboardStats.students: the "Total Students" card */
export interface DashboardStudentStats {
  total: number;
  /** "+N this term" — enrolments in the current session, not new user rows */
  newInCurrentSession: number;
}

/** DashboardStats.staff: the "Total Staff" card */
export interface DashboardStaffStats {
  total: number;
  /** "N on leave" — approved leave covering today */
  onLeave: number;
}

/**
 * DashboardStats.fees: the "Fees Collected" card.
 * `enabled` is false when the fees module is switched off — hide the card, don't error.
 * `target` and `percentOfTarget` are null unless `meridian.dashboard.fee-target` is configured.
 */
export interface DashboardFeeStats {
  enabled: boolean;
  collected: number;
  payments: number;
  studentsPaid: number;
  target: number | null;
  percentOfTarget: number | null;
}

/** DashboardStats.classes: the "Active Classes" card */
export interface DashboardClassStats {
  total: number;
  /** "All teachers assigned" — 0 means every class has a form teacher */
  withoutFormTeacher: number;
}

/** DashboardStats: the whole response of GET /dashboard/stats */
export interface DashboardStats {
  students: DashboardStudentStats;
  staff: DashboardStaffStats;
  fees: DashboardFeeStats;
  classes: DashboardClassStats;
}

/** EnrollmentTrendPoint: one year of the "Enrollment Trends" chart */
export interface EnrollmentTrendPoint {
  year: number;
  boys: number;
  girls: number;
  total: number;
}