// Types for the Timesheet application

// ============================================================
// User & Permission
// ============================================================
export type UserRole = 'admin' | 'manager' | 'user';

export interface Permission {
  canManageUsers: boolean;
  canManageProjects: boolean;
  canManageTasks: boolean;
  canManageHolidays: boolean;
  canViewDashboard: boolean;
  canViewAllTimesheets: boolean;
  canApproveEditRequests: boolean;
  canExportReports: boolean;
  canViewAuditLogs: boolean;
}

export const ROLE_PERMISSIONS: Record<UserRole, Permission> = {
  admin: {
    canManageUsers: true,
    canManageProjects: true,
    canManageTasks: true,
    canManageHolidays: true,
    canViewDashboard: true,
    canViewAllTimesheets: true,
    canApproveEditRequests: true,
    canExportReports: true,
    canViewAuditLogs: true,
  },
  manager: {
    canManageUsers: false,
    canManageProjects: false,
    canManageTasks: false,
    canManageHolidays: false,
    canViewDashboard: true,
    canViewAllTimesheets: true,
    canApproveEditRequests: true,
    canExportReports: true,
    canViewAuditLogs: false,
  },
  user: {
    canManageUsers: false,
    canManageProjects: false,
    canManageTasks: false,
    canManageHolidays: false,
    canViewDashboard: false,
    canViewAllTimesheets: false,
    canApproveEditRequests: false,
    canExportReports: false,
    canViewAuditLogs: false,
  },
};

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  departmentId: string;
  lineManagerId: string;
  isActive: boolean;
}

// ============================================================
// Department
// ============================================================
export interface Department {
  id: string;
  code: string; // e.g. "01001"
  name: string;
  isActive: boolean;
}

// ============================================================
// Project
// ============================================================
export type ProjectStatus = 'planning' | 'active' | 'on-hold' | 'completed' | 'cancelled';

export interface ProjectMember {
  userId: string;
  role: string; // e.g. "Project Manager", "Engineer"
  allocation: number; // % allocation e.g. 100, 50
  monthlyCost?: number; // optional cost per month (THB)
}

export interface ProjectPhase {
  id: string;
  name: string;
  startDate: string;
  endDate: string;
  budgetHours: number;
  description?: string;
}

export interface Project {
  id: string;
  code: string; // e.g. "11001"
  name: string;
  isActive: boolean;
  // Extended fields
  description?: string;
  status?: ProjectStatus;
  clientName?: string;
  startDate?: string;
  endDate?: string;
  budgetHours?: number;
  budgetCost?: number; // THB
  projectManagerId?: string;
  members?: ProjectMember[];
  phases?: ProjectPhase[];
  notes?: string;
}

// ============================================================
// Task
// ============================================================
export type TaskCategory =
  | 'Holiday'
  | 'Training'
  | 'Meetings'
  | 'Traveling'
  | 'Business Development'
  | 'Lessons Learned'
  | 'Marketing'
  | 'Safety'
  | 'Department/Corporate'
  | 'Unassigned'
  // Project task categories
  | 'PM&Administration'
  | 'Civil Engineering'
  | 'Mechanical Engineering'
  | 'Control/Electrical Engineering'
  | 'Project Controls'
  | 'Procurement'
  | 'Construction';

export interface Task {
  id: string;
  code: string; // e.g. "1001", "0011"
  name: string;
  category: TaskCategory;
  type: 'oh' | 'project'; // OH = overhead/indirect, Project = direct
  isFixed: boolean; // Holiday/Leave tasks cannot be deleted
  isActive: boolean;
}

// ============================================================
// Holiday (Company Calendar)
// ============================================================
export interface Holiday {
  id: string;
  date: string; // ISO date YYYY-MM-DD
  name: string;
  isRecurring: boolean; // true = same date every year
}

// ============================================================
// Timesheet
// ============================================================
export interface TimesheetEntry {
  projectId: string; // for project tasks, or departmentId for OH tasks
  taskId: string;
  day: string; // ISO date string YYYY-MM-DD
  hours: number;
}

export interface WeekData {
  weekNumber: number;
  weekStart: string; // ISO date string
  weekEnd: string;
  isLocked: boolean;
  entries: TimesheetEntry[];
  totalHours: number;
}

export interface TimesheetRow {
  id: string;
  projectId: string;
  taskId: string;
  hours: Record<string, number>; // day ISO string -> hours
}

export interface MonthTimesheetResponse {
  userId: string;
  month: string; // YYYY-MM
  weeks: WeekData[];
}

// ============================================================
// Edit Request
// ============================================================
export type EditRequestStatus = 'pending' | 'approved' | 'rejected';

export interface EditRequest {
  id: string;
  userId: string;
  userName: string;
  weekStart: string;
  reason: string;
  status: EditRequestStatus;
  reviewedBy?: string;
  reviewedAt?: string;
  createdAt: string;
}

// ============================================================
// Audit Log
// ============================================================
export type AuditAction =
  | 'timesheet_save'
  | 'timesheet_submit'
  | 'timesheet_lock'
  | 'edit_request_create'
  | 'edit_request_approve'
  | 'edit_request_reject'
  | 'user_create'
  | 'user_update'
  | 'user_deactivate'
  | 'project_create'
  | 'project_update'
  | 'task_create'
  | 'task_update'
  | 'holiday_create'
  | 'holiday_update'
  | 'holiday_delete'
  | 'permission_change';

export interface AuditLog {
  id: string;
  userId: string;
  userName: string;
  action: AuditAction;
  target: string; // e.g. "project/11001", "user/u5"
  details: string; // human-readable description
  timestamp: string; // ISO datetime
}

// ============================================================
// Dashboard
// ============================================================
export interface DashboardStats {
  totalProjects: number;
  totalEmployees: number;
  submittedThisWeek: number; // percentage
  totalHoursThisMonth: number;
  projectHours: { projectCode: string; projectName: string; hours: number }[];
  taskCodeHours: { taskCode: string; taskName: string; hours: number }[];
  employeeProjects: {
    name: string;
    department: string;
    project: string;
    hoursThisWeek: number;
    status: string;
  }[];
}

// ============================================================
// Historical Data
// ============================================================
export interface HistoricalRecord {
  userId: string;
  userName: string;
  department: string;
  weekStart: string;
  weekEnd: string;
  totalHours: number;
  projectBreakdown: { projectCode: string; projectName: string; hours: number }[];
  status: 'submitted' | 'incomplete' | 'locked';
}
