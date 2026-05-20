import { User, Department, Project, Task, WeekData, DashboardStats, Holiday, AuditLog, EditRequest, HistoricalRecord } from './types';

// ============================================================
// Current User (mock logged-in user)
// ============================================================
export const currentUser: User = {
  id: 'u1',
  name: 'สมชาย มีสุข',
  email: 'somchai.m@ges.co.th',
  role: 'user',
  departmentId: 'd3',
  lineManagerId: 'u5',
  isActive: true,
};

// ============================================================
// All Users (~150 GES employees, showing representative sample)
// ============================================================
export const users: User[] = [
  currentUser,
  { id: 'u2', name: 'สมหญิง รักดี', email: 'somying.r@ges.co.th', role: 'user', departmentId: 'd3', lineManagerId: 'u5', isActive: true },
  { id: 'u3', name: 'วิชัย ใจดี', email: 'wichai.j@ges.co.th', role: 'user', departmentId: 'd2', lineManagerId: 'u5', isActive: true },
  { id: 'u4', name: 'สุดา แก้วมณี', email: 'suda.k@ges.co.th', role: 'user', departmentId: 'd4', lineManagerId: 'u6', isActive: true },
  { id: 'u5', name: 'ประเสริฐ ทองดี', email: 'prasert.t@ges.co.th', role: 'manager', departmentId: 'd5', lineManagerId: 'u10', isActive: true },
  { id: 'u6', name: 'นิภา สว่างจิต', email: 'nipa.s@ges.co.th', role: 'manager', departmentId: 'd3', lineManagerId: 'u10', isActive: true },
  { id: 'u7', name: 'อนุชา มั่นคง', email: 'anucha.m@ges.co.th', role: 'user', departmentId: 'd9', lineManagerId: 'u6', isActive: true },
  { id: 'u8', name: 'พิมพ์ใจ ศรีสุข', email: 'pimjai.s@ges.co.th', role: 'user', departmentId: 'd3', lineManagerId: 'u6', isActive: true },
  { id: 'u9', name: 'ธนา วงศ์สกุล', email: 'thana.w@ges.co.th', role: 'user', departmentId: 'd2', lineManagerId: 'u5', isActive: false },
  { id: 'u10', name: 'กิตติ ศิริวัฒน์', email: 'kitti.s@ges.co.th', role: 'admin', departmentId: 'd1', lineManagerId: '', isActive: true },
  { id: 'u11', name: 'รัตนา ภูมิพัฒน์', email: 'rattana.p@ges.co.th', role: 'user', departmentId: 'd8', lineManagerId: 'u10', isActive: true },
  { id: 'u12', name: 'สุรศักดิ์ เจริญผล', email: 'surasak.c@ges.co.th', role: 'user', departmentId: 'd10', lineManagerId: 'u6', isActive: true },
];

// ============================================================
// Holidays (Company Calendar 2026)
// ============================================================
export const holidays: Holiday[] = [
  { id: 'h1', date: '2026-01-01', name: 'วันขึ้นปีใหม่', isRecurring: true },
  { id: 'h2', date: '2026-02-26', name: 'วันมาฆบูชา', isRecurring: false },
  { id: 'h3', date: '2026-04-06', name: 'วันจักรี', isRecurring: true },
  { id: 'h4', date: '2026-04-13', name: 'วันสงกรานต์', isRecurring: true },
  { id: 'h5', date: '2026-04-14', name: 'วันสงกรานต์', isRecurring: true },
  { id: 'h6', date: '2026-04-15', name: 'วันสงกรานต์', isRecurring: true },
  { id: 'h7', date: '2026-05-01', name: 'วันแรงงาน', isRecurring: true },
  { id: 'h8', date: '2026-05-04', name: 'วันฉัตรมงคล', isRecurring: true },
  { id: 'h9', date: '2026-05-22', name: 'วันวิสาขบูชา', isRecurring: false },
  { id: 'h10', date: '2026-06-03', name: 'วันเฉลิมพระชนมพรรษา ร.10', isRecurring: true },
  { id: 'h11', date: '2026-07-19', name: 'วันอาสาฬหบูชา', isRecurring: false },
  { id: 'h12', date: '2026-07-20', name: 'วันเข้าพรรษา', isRecurring: false },
  { id: 'h13', date: '2026-07-28', name: 'วันเฉลิมพระชนมพรรษา ร.10', isRecurring: true },
  { id: 'h14', date: '2026-08-12', name: 'วันแม่แห่งชาติ', isRecurring: true },
  { id: 'h15', date: '2026-10-13', name: 'วันคล้ายวันสวรรคต ร.9', isRecurring: true },
  { id: 'h16', date: '2026-10-23', name: 'วันปิยมหาราช', isRecurring: true },
  { id: 'h17', date: '2026-12-05', name: 'วันพ่อแห่งชาติ', isRecurring: true },
  { id: 'h18', date: '2026-12-10', name: 'วันรัฐธรรมนูญ', isRecurring: true },
  { id: 'h19', date: '2026-12-31', name: 'วันสิ้นปี', isRecurring: true },
];

// ============================================================
// Audit Logs
// ============================================================
export const auditLogs: AuditLog[] = [
  { id: 'log1', userId: 'u1', userName: 'สมชาย มีสุข', action: 'timesheet_save', target: 'week/2026-05-18', details: 'บันทึกร่าง W4 — 12 ชม.', timestamp: '2026-05-19T09:30:00' },
  { id: 'log2', userId: 'u3', userName: 'วิชัย ใจดี', action: 'timesheet_submit', target: 'week/2026-05-11', details: 'ส่งข้อมูล W3 — 40 ชม.', timestamp: '2026-05-18T17:00:00' },
  { id: 'log3', userId: 'u2', userName: 'สมหญิง รักดี', action: 'edit_request_create', target: 'week/2026-05-04', details: 'ขอแก้ไข W2 — เหตุผล: ลืมกรอกวันพฤหัสบดี', timestamp: '2026-05-18T14:20:00' },
  { id: 'log4', userId: 'u5', userName: 'ประเสริฐ ทองดี', action: 'edit_request_approve', target: 'request/req1', details: 'อนุมัติคำขอแก้ไขของ สมหญิง W2', timestamp: '2026-05-18T15:00:00' },
  { id: 'log5', userId: 'u10', userName: 'กิตติ ศิริวัฒน์', action: 'user_create', target: 'user/u12', details: 'สร้างผู้ใช้ สุรศักดิ์ เจริญผล', timestamp: '2026-05-17T10:00:00' },
  { id: 'log6', userId: 'u10', userName: 'กิตติ ศิริวัฒน์', action: 'project_update', target: 'project/11020', details: 'แก้ไขชื่อ GMTP LNG', timestamp: '2026-05-16T11:30:00' },
  { id: 'log7', userId: 'u10', userName: 'กิตติ ศิริวัฒน์', action: 'holiday_create', target: 'holiday/h9', details: 'เพิ่มวันหยุด วันวิสาขบูชา 22 พ.ค.', timestamp: '2026-05-15T09:00:00' },
  { id: 'log8', userId: 'u1', userName: 'สมชาย มีสุข', action: 'timesheet_submit', target: 'week/2026-05-04', details: 'ส่งข้อมูล W2 — 48 ชม.', timestamp: '2026-05-11T08:30:00' },
  { id: 'log9', userId: 'u10', userName: 'กิตติ ศิริวัฒน์', action: 'permission_change', target: 'user/u5', details: 'เปลี่ยนสิทธิ์ ประเสริฐ เป็น Manager', timestamp: '2026-05-10T14:00:00' },
  { id: 'log10', userId: 'u10', userName: 'กิตติ ศิริวัฒน์', action: 'task_create', target: 'task/oh26', details: 'สร้าง Task 9001 Unassigned', timestamp: '2026-05-09T10:00:00' },
];

// ============================================================
// Edit Requests
// ============================================================
export const editRequests: EditRequest[] = [
  { id: 'req1', userId: 'u2', userName: 'สมหญิง รักดี', weekStart: '2026-05-04', reason: 'ลืมกรอกวันพฤหัสบดี', status: 'approved', reviewedBy: 'u5', reviewedAt: '2026-05-18T15:00:00', createdAt: '2026-05-18T14:20:00' },
  { id: 'req2', userId: 'u4', userName: 'สุดา แก้วมณี', weekStart: '2026-05-11', reason: 'กรอกผิดโปรเจค', status: 'pending', createdAt: '2026-05-19T10:00:00' },
];

// ============================================================
// Historical Data
// ============================================================
export const historicalRecords: HistoricalRecord[] = [
  { userId: 'u1', userName: 'สมชาย มีสุข', department: 'Engineering', weekStart: '2026-04-27', weekEnd: '2026-05-03', totalHours: 40, projectBreakdown: [{ projectCode: '11001', projectName: 'SOSB 2569', hours: 32 }, { projectCode: 'OH', projectName: 'Gulf Corporate Meeting', hours: 8 }], status: 'submitted' },
  { userId: 'u1', userName: 'สมชาย มีสุข', department: 'Engineering', weekStart: '2026-05-04', weekEnd: '2026-05-10', totalHours: 48, projectBreakdown: [{ projectCode: '11001', projectName: 'SOSB 2569', hours: 40 }, { projectCode: 'OH', projectName: 'Holidays', hours: 8 }], status: 'submitted' },
  { userId: 'u1', userName: 'สมชาย มีสุข', department: 'Engineering', weekStart: '2026-05-11', weekEnd: '2026-05-17', totalHours: 24, projectBreakdown: [{ projectCode: '11001', projectName: 'SOSB 2569', hours: 24 }], status: 'incomplete' },
  { userId: 'u3', userName: 'วิชัย ใจดี', department: 'Project Management', weekStart: '2026-05-04', weekEnd: '2026-05-10', totalHours: 40, projectBreakdown: [{ projectCode: '11002', projectName: 'GSO 2569', hours: 40 }], status: 'submitted' },
  { userId: 'u5', userName: 'ประเสริฐ ทองดี', department: 'Project Control', weekStart: '2026-05-04', weekEnd: '2026-05-10', totalHours: 40, projectBreakdown: [{ projectCode: '11020', projectName: 'GMTP LNG', hours: 40 }], status: 'submitted' },
];

// ============================================================
// Departments (from master.xlsx - Department List)
// ============================================================
export const departments: Department[] = [
  { id: 'd1', code: '01001', name: 'Management', isActive: true },
  { id: 'd2', code: '02001', name: 'Project Management', isActive: true },
  { id: 'd3', code: '02002', name: 'Engineering', isActive: true },
  { id: 'd4', code: '02003', name: 'Construction', isActive: true },
  { id: 'd5', code: '02004', name: 'Project Control', isActive: true },
  { id: 'd6', code: '02005', name: 'Grid Connection', isActive: true },
  { id: 'd7', code: '02006', name: 'BOI', isActive: true },
  { id: 'd8', code: '02007', name: 'Admin', isActive: true },
  { id: 'd9', code: '02008', name: 'Procurement', isActive: true },
  { id: 'd10', code: '02009', name: 'HSE', isActive: true },
];

// ============================================================
// Projects (from master.xlsx - Project List)
// ============================================================
export const projects: Project[] = [
  { id: 'p1', code: '11001', name: 'SOSB 2569', isActive: true },
  { id: 'p2', code: '11002', name: 'GSO 2569', isActive: true },
  { id: 'p3', code: '11003', name: 'SOSB 2570', isActive: true },
  { id: 'p4', code: '11004', name: 'SOSB 2571', isActive: true },
  { id: 'p5', code: '11005', name: 'RPE 2571', isActive: true },
  { id: 'p6', code: '11006', name: 'GSO 2571', isActive: true },
  { id: 'p7', code: '11007', name: 'EGCO 2572', isActive: true },
  { id: 'p8', code: '11008', name: 'ET 2572', isActive: true },
  { id: 'p9', code: '11009', name: 'SOSB 2572', isActive: true },
  { id: 'p10', code: '11010', name: 'GSO 2572', isActive: true },
  { id: 'p11', code: '11011', name: 'RPE 2572', isActive: true },
  { id: 'p12', code: '11012', name: 'UBE 2572', isActive: true },
  { id: 'p13', code: '11013', name: 'EGCO 2572-73', isActive: true },
  { id: 'p14', code: '11014', name: 'ET 2573', isActive: true },
  { id: 'p15', code: '11015', name: 'GSO 2573', isActive: true },
  { id: 'p16', code: '11016', name: 'RSC 2573', isActive: true },
  { id: 'p17', code: '11017', name: 'RPE 2572', isActive: true },
  { id: 'p18', code: '11018', name: 'Wind 2027', isActive: true },
  { id: 'p19', code: '11019', name: 'Wind 2029', isActive: true },
  { id: 'p20', code: '11020', name: 'GMTP LNG', isActive: true },
  { id: 'p21', code: '11021', name: 'Industrial Waste-to-Energy', isActive: true },
  { id: 'p22', code: '11022', name: 'Thai Tank Terminal - Chang Project', isActive: true },
  { id: 'p23', code: '11023', name: 'Laem Chabang Container Port', isActive: true },
  { id: 'p24', code: '11024', name: 'Burapa IPP', isActive: true },
  { id: 'p25', code: '11025', name: 'Pak Lay Hydro Power Plant', isActive: true },
  { id: 'p26', code: '11026', name: 'Pak Beng Hydro Power Plant', isActive: true },
];

// ============================================================
// OH Tasks (from master.xlsx - OH Task List)
// ============================================================
export const ohTasks: Task[] = [
  // Holiday
  { id: 'oh1', code: '1001', name: 'Holidays', category: 'Holiday', type: 'oh', isFixed: true, isActive: true },
  { id: 'oh2', code: '1002', name: 'Annual Leave', category: 'Holiday', type: 'oh', isFixed: true, isActive: true },
  { id: 'oh3', code: '1003', name: 'Personal Leave', category: 'Holiday', type: 'oh', isFixed: true, isActive: true },
  { id: 'oh4', code: '1004', name: 'Sick Leave', category: 'Holiday', type: 'oh', isFixed: true, isActive: true },
  { id: 'oh5', code: '1005', name: 'Others', category: 'Holiday', type: 'oh', isFixed: true, isActive: true },
  // Training
  { id: 'oh6', code: '2001', name: 'Internal Training', category: 'Training', type: 'oh', isFixed: false, isActive: true },
  { id: 'oh7', code: '2002', name: 'External Training', category: 'Training', type: 'oh', isFixed: false, isActive: true },
  // Meetings
  { id: 'oh8', code: '3001', name: 'Gulf Corporate Meeting', category: 'Meetings', type: 'oh', isFixed: false, isActive: true },
  { id: 'oh9', code: '3002', name: 'Business Units', category: 'Meetings', type: 'oh', isFixed: false, isActive: true },
  { id: 'oh10', code: '3003', name: 'Project Companies', category: 'Meetings', type: 'oh', isFixed: false, isActive: true },
  { id: 'oh11', code: '3004', name: 'GES Board', category: 'Meetings', type: 'oh', isFixed: false, isActive: true },
  { id: 'oh12', code: '3005', name: 'GES Inter Department', category: 'Meetings', type: 'oh', isFixed: false, isActive: true },
  // Traveling
  { id: 'oh13', code: '3101', name: 'Domestic Traveling', category: 'Traveling', type: 'oh', isFixed: false, isActive: true },
  { id: 'oh14', code: '3102', name: 'Oversea Traveling', category: 'Traveling', type: 'oh', isFixed: false, isActive: true },
  // Business Development
  { id: 'oh15', code: '4001', name: 'Gulf and Affiliates', category: 'Business Development', type: 'oh', isFixed: false, isActive: true },
  { id: 'oh16', code: '4002', name: 'External', category: 'Business Development', type: 'oh', isFixed: false, isActive: true },
  { id: 'oh17', code: '4003', name: 'Marketing', category: 'Business Development', type: 'oh', isFixed: false, isActive: true },
  // Lessons Learned
  { id: 'oh18', code: '5001', name: 'R&D / Technical Investigation / Procedure Development Work', category: 'Lessons Learned', type: 'oh', isFixed: false, isActive: true },
  { id: 'oh19', code: '5002', name: 'Project Review', category: 'Lessons Learned', type: 'oh', isFixed: false, isActive: true },
  // Department/Corporate Work
  { id: 'oh20', code: '8101', name: 'General Administration', category: 'Department/Corporate', type: 'oh', isFixed: false, isActive: true },
  { id: 'oh21', code: '8102', name: 'Compliance', category: 'Department/Corporate', type: 'oh', isFixed: false, isActive: true },
  { id: 'oh22', code: '8103', name: 'Strategic Planning', category: 'Department/Corporate', type: 'oh', isFixed: false, isActive: true },
  { id: 'oh23', code: '8104', name: 'Performance Management', category: 'Department/Corporate', type: 'oh', isFixed: false, isActive: true },
  { id: 'oh24', code: '8105', name: 'HR Development', category: 'Department/Corporate', type: 'oh', isFixed: false, isActive: true },
  { id: 'oh25', code: '8106', name: 'Interview', category: 'Department/Corporate', type: 'oh', isFixed: false, isActive: true },
  // Unassigned
  { id: 'oh26', code: '9001', name: 'Unassigned / Waiting for Assignment', category: 'Unassigned', type: 'oh', isFixed: false, isActive: true },
];

// ============================================================
// Project Tasks (from master.xlsx - Project Task List)
// ============================================================
export const projectTasks: Task[] = [
  // PM & Administration
  { id: 'pt1', code: '0011', name: 'Project Administration - General', category: 'PM&Administration', type: 'project', isFixed: false, isActive: true },
  { id: 'pt2', code: '0012', name: 'BOI', category: 'PM&Administration', type: 'project', isFixed: false, isActive: true },
  { id: 'pt3', code: '0013', name: 'Project Director', category: 'PM&Administration', type: 'project', isFixed: false, isActive: true },
  { id: 'pt4', code: '0014', name: 'Project Manager', category: 'PM&Administration', type: 'project', isFixed: false, isActive: true },
  { id: 'pt5', code: '0015', name: 'Engineering Manager', category: 'PM&Administration', type: 'project', isFixed: false, isActive: true },
  { id: 'pt6', code: '0016', name: 'Construction Manager', category: 'PM&Administration', type: 'project', isFixed: false, isActive: true },
  { id: 'pt7', code: '0017', name: 'Commissioning Manager', category: 'PM&Administration', type: 'project', isFixed: false, isActive: true },
  // Civil Engineering
  { id: 'pt8', code: '0110', name: 'Civil Engineering Administration', category: 'Civil Engineering', type: 'project', isFixed: false, isActive: true },
  { id: 'pt9', code: '0130', name: 'Civil Engineering Permitting and Licensing', category: 'Civil Engineering', type: 'project', isFixed: false, isActive: true },
  { id: 'pt10', code: '0140', name: 'Civil Engineering Conceptual Design', category: 'Civil Engineering', type: 'project', isFixed: false, isActive: true },
  { id: 'pt11', code: '0150', name: 'Civil Engineering Detailed Design', category: 'Civil Engineering', type: 'project', isFixed: false, isActive: true },
  { id: 'pt12', code: '0161', name: 'Civil Engineering - Preaward', category: 'Civil Engineering', type: 'project', isFixed: false, isActive: true },
  { id: 'pt13', code: '0162', name: 'Civil Engineering - Postaward', category: 'Civil Engineering', type: 'project', isFixed: false, isActive: true },
  { id: 'pt14', code: '0163', name: 'Civil Engineering - FAT', category: 'Civil Engineering', type: 'project', isFixed: false, isActive: true },
  { id: 'pt15', code: '0180', name: 'Civil Engineering - Construction Support', category: 'Civil Engineering', type: 'project', isFixed: false, isActive: true },
  { id: 'pt16', code: '0191', name: 'Civil Engineering - As-Builts', category: 'Civil Engineering', type: 'project', isFixed: false, isActive: true },
  // Mechanical Engineering
  { id: 'pt17', code: '0210', name: 'Mechanical Engineering Administration', category: 'Mechanical Engineering', type: 'project', isFixed: false, isActive: true },
  { id: 'pt18', code: '0230', name: 'Mechanical Engineering Permitting and Licensing', category: 'Mechanical Engineering', type: 'project', isFixed: false, isActive: true },
  { id: 'pt19', code: '0240', name: 'Mechanical Engineering Conceptual Design', category: 'Mechanical Engineering', type: 'project', isFixed: false, isActive: true },
  { id: 'pt20', code: '0250', name: 'Mechanical Engineering Detailed Design', category: 'Mechanical Engineering', type: 'project', isFixed: false, isActive: true },
  { id: 'pt21', code: '0261', name: 'Mechanical Engineering - Preaward', category: 'Mechanical Engineering', type: 'project', isFixed: false, isActive: true },
  { id: 'pt22', code: '0262', name: 'Mechanical Engineering - Postaward', category: 'Mechanical Engineering', type: 'project', isFixed: false, isActive: true },
  { id: 'pt23', code: '0263', name: 'Mechanical Engineering - FAT', category: 'Mechanical Engineering', type: 'project', isFixed: false, isActive: true },
  { id: 'pt24', code: '0280', name: 'Mechanical Engineering - Construction Support', category: 'Mechanical Engineering', type: 'project', isFixed: false, isActive: true },
  { id: 'pt25', code: '0291', name: 'Mechanical Engineering - As-Builts', category: 'Mechanical Engineering', type: 'project', isFixed: false, isActive: true },
  // Control/Electrical Engineering
  { id: 'pt26', code: '0310', name: 'Control/Electrical Engineering Administration', category: 'Control/Electrical Engineering', type: 'project', isFixed: false, isActive: true },
  { id: 'pt27', code: '0330', name: 'Control/Electrical Engineering Permitting and Licensing', category: 'Control/Electrical Engineering', type: 'project', isFixed: false, isActive: true },
  { id: 'pt28', code: '0340', name: 'Control/Electrical Engineering Conceptual Design', category: 'Control/Electrical Engineering', type: 'project', isFixed: false, isActive: true },
  { id: 'pt29', code: '0350', name: 'Control/Electrical Engineering Detailed Design', category: 'Control/Electrical Engineering', type: 'project', isFixed: false, isActive: true },
  { id: 'pt30', code: '0361', name: 'Control/Electrical Engineering - Preaward', category: 'Control/Electrical Engineering', type: 'project', isFixed: false, isActive: true },
  { id: 'pt31', code: '0362', name: 'Control/Electrical Engineering - Postaward', category: 'Control/Electrical Engineering', type: 'project', isFixed: false, isActive: true },
  { id: 'pt32', code: '0363', name: 'Control/Electrical Engineering - FAT', category: 'Control/Electrical Engineering', type: 'project', isFixed: false, isActive: true },
  { id: 'pt33', code: '0380', name: 'Control/Electrical Engineering - Construction Support', category: 'Control/Electrical Engineering', type: 'project', isFixed: false, isActive: true },
  { id: 'pt34', code: '0391', name: 'Control/Electrical Engineering - As-Builts', category: 'Control/Electrical Engineering', type: 'project', isFixed: false, isActive: true },
  // Project Controls
  { id: 'pt35', code: '0510', name: 'Project Controls Administration', category: 'Project Controls', type: 'project', isFixed: false, isActive: true },
  // Procurement
  { id: 'pt36', code: '0610', name: 'Procurement Administration', category: 'Procurement', type: 'project', isFixed: false, isActive: true },
  { id: 'pt37', code: '0660', name: 'Procurement - Bid List Development (Equipment)', category: 'Procurement', type: 'project', isFixed: false, isActive: true },
  { id: 'pt38', code: '0661', name: 'Procurement - Bidding & Evaluation (Equipment)', category: 'Procurement', type: 'project', isFixed: false, isActive: true },
  { id: 'pt39', code: '0662', name: 'Procurement - Contract Negotiations & Award (Equipment)', category: 'Procurement', type: 'project', isFixed: false, isActive: true },
  { id: 'pt40', code: '0663', name: 'Procurement - Expediting (Equipment)', category: 'Procurement', type: 'project', isFixed: false, isActive: true },
  { id: 'pt41', code: '0664', name: 'Procurement - Logistics (Equipment)', category: 'Procurement', type: 'project', isFixed: false, isActive: true },
  { id: 'pt42', code: '0665', name: 'Procurement - Warranty Administration (Equipment)', category: 'Procurement', type: 'project', isFixed: false, isActive: true },
  { id: 'pt43', code: '0666', name: 'Procurement - Bid List Development (EPC)', category: 'Procurement', type: 'project', isFixed: false, isActive: true },
  { id: 'pt44', code: '0667', name: 'Procurement - Bidding & Evaluation (EPC)', category: 'Procurement', type: 'project', isFixed: false, isActive: true },
  { id: 'pt45', code: '0668', name: 'Procurement - Contract Negotiations & Award (EPC)', category: 'Procurement', type: 'project', isFixed: false, isActive: true },
  // Construction
  { id: 'pt46', code: '1710', name: 'Site Manager', category: 'Construction', type: 'project', isFixed: false, isActive: true },
  { id: 'pt47', code: '1711', name: 'Site Engineer', category: 'Construction', type: 'project', isFixed: false, isActive: true },
  { id: 'pt48', code: '1712', name: 'Safety Officer', category: 'Construction', type: 'project', isFixed: false, isActive: true },
  { id: 'pt49', code: '1713', name: 'Commissioning Manager', category: 'Construction', type: 'project', isFixed: false, isActive: true },
];

// Combined tasks for backward compatibility
export const tasks: Task[] = [...ohTasks, ...projectTasks];

// ============================================================
// Timesheet Entries for May 2026
// ============================================================

// W1: Apr 27 - May 3 (using real project codes)
// 11001 SOSB 2569 / 0150 Civil Detailed Design = 8h x 4 days = 32h
// Department / 3001 Gulf Corporate Meeting = 2h x 4 days = 8h
// Total = 40h
const w1Entries = (() => {
  const entries: { projectId: string; taskId: string; day: string; hours: number }[] = [];
  const days = ['2026-04-30', '2026-05-01', '2026-05-02', '2026-05-03'];
  days.forEach(day => {
    entries.push({ projectId: 'p1', taskId: 'pt11', day, hours: 8 }); // SOSB 2569 / Civil Detailed Design
    entries.push({ projectId: 'd3', taskId: 'oh8', day, hours: 2 });  // Engineering dept / Gulf Corporate Meeting
  });
  return entries;
})();

// W2: May 4-10
// 11001 SOSB 2569 / 0150 Civil Detailed Design = 8h Mon-Fri = 40h
// Department / 1001 Holidays = 8h Sat = 8h
// Total = 48h
const w2Entries = (() => {
  const entries: { projectId: string; taskId: string; day: string; hours: number }[] = [];
  const weekdays = ['2026-05-04', '2026-05-05', '2026-05-06', '2026-05-07', '2026-05-08'];
  weekdays.forEach(day => {
    entries.push({ projectId: 'p1', taskId: 'pt11', day, hours: 8 });
  });
  entries.push({ projectId: 'd3', taskId: 'oh1', day: '2026-05-09', hours: 8 }); // Holidays Sat
  return entries;
})();

// W3: May 11-17
// 11001 SOSB 2569 / 0250 Mechanical Detailed Design = 8h Mon-Wed = 24h
// Total = 24h (incomplete)
const w3Entries = (() => {
  const entries: { projectId: string; taskId: string; day: string; hours: number }[] = [];
  const days = ['2026-05-11', '2026-05-12', '2026-05-13'];
  days.forEach(day => {
    entries.push({ projectId: 'p1', taskId: 'pt20', day, hours: 8 }); // Mechanical Detailed Design
  });
  return entries;
})();

// W4: May 18-24 — current week
// 11001 SOSB 2569 / 0150 Civil Detailed Design = 8h Mon = 8h
// 11002 GSO 2569 / 0011 Project Admin = 4h Tue = 4h
// Total = 12h (in progress)
const w4Entries = (() => {
  const entries: { projectId: string; taskId: string; day: string; hours: number }[] = [];
  entries.push({ projectId: 'p1', taskId: 'pt11', day: '2026-05-18', hours: 8 });
  entries.push({ projectId: 'p2', taskId: 'pt1', day: '2026-05-19', hours: 4 });
  return entries;
})();

// ============================================================
// Week Data for May 2026
// ============================================================
export const may2026Weeks: WeekData[] = [
  {
    weekNumber: 1,
    weekStart: '2026-04-27',
    weekEnd: '2026-05-03',
    isLocked: true,
    entries: w1Entries,
    totalHours: 40,
  },
  {
    weekNumber: 2,
    weekStart: '2026-05-04',
    weekEnd: '2026-05-10',
    isLocked: true,
    entries: w2Entries,
    totalHours: 48,
  },
  {
    weekNumber: 3,
    weekStart: '2026-05-11',
    weekEnd: '2026-05-17',
    isLocked: true,
    entries: w3Entries,
    totalHours: 24,
  },
  {
    weekNumber: 4,
    weekStart: '2026-05-18',
    weekEnd: '2026-05-24',
    isLocked: false,
    entries: w4Entries,
    totalHours: 12,
  },
  {
    weekNumber: 5,
    weekStart: '2026-05-25',
    weekEnd: '2026-05-31',
    isLocked: false,
    entries: [],
    totalHours: 0,
  },
];

// ============================================================
// Dashboard Stats
// ============================================================
export const dashboardStats: DashboardStats = {
  totalProjects: 26,
  totalEmployees: 150,
  submittedThisWeek: 48,
  totalHoursThisMonth: 4820,
  projectHours: [
    { projectCode: '11001', projectName: 'SOSB 2569', hours: 1280 },
    { projectCode: '11002', projectName: 'GSO 2569', hours: 960 },
    { projectCode: '11007', projectName: 'EGCO 2572', hours: 720 },
    { projectCode: '11020', projectName: 'GMTP LNG', hours: 640 },
    { projectCode: '11025', projectName: 'Pak Lay Hydro', hours: 480 },
    { projectCode: '11003', projectName: 'SOSB 2570', hours: 320 },
  ],
  taskCodeHours: [
    { taskCode: '0150', taskName: 'Civil Detailed Design', hours: 1840 },
    { taskCode: '0250', taskName: 'Mechanical Detailed Design', hours: 960 },
    { taskCode: '0350', taskName: 'Electrical Detailed Design', hours: 720 },
    { taskCode: '0011', taskName: 'Project Admin', hours: 480 },
    { taskCode: '1001', taskName: 'Holidays', hours: 320 },
    { taskCode: '3001', taskName: 'Gulf Corporate Meeting', hours: 240 },
  ],
  employeeProjects: [
    { name: 'สมชาย มีสุข', department: 'Engineering', project: '11001', hoursThisWeek: 40, status: 'ส่งแล้ว' },
    { name: 'สมหญิง รักดี', department: 'Engineering', project: '11001', hoursThisWeek: 38, status: 'ยังไม่ครบ' },
    { name: 'วิชัย ใจดี', department: 'Project Management', project: '11002', hoursThisWeek: 40, status: 'ส่งแล้ว' },
    { name: 'สุดา แก้วมณี', department: 'Construction', project: '11007', hoursThisWeek: 32, status: 'ยังไม่ครบ' },
    { name: 'ประเสริฐ ทองดี', department: 'Project Control', project: '11020', hoursThisWeek: 40, status: 'ส่งแล้ว' },
    { name: 'นิภา สว่างจิต', department: 'Engineering', project: '11025', hoursThisWeek: 24, status: 'ยังไม่ครบ' },
    { name: 'อนุชา มั่นคง', department: 'Procurement', project: '11001', hoursThisWeek: 40, status: 'ส่งแล้ว' },
    { name: 'พิมพ์ใจ ศรีสุข', department: 'Engineering', project: '11002', hoursThisWeek: 36, status: 'ยังไม่ครบ' },
  ],
};
