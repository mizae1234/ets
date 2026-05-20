'use client';

import { useState, useEffect } from 'react';
import AdminSidebar from '@/components/AdminSidebar';
import { AuditLog } from '@/lib/types';

const actionLabels: Record<string, { label: string; color: string }> = {
  timesheet_save: { label: 'บันทึกร่าง', color: 'bg-slate-100 text-slate-600' },
  timesheet_submit: { label: 'ส่งข้อมูล', color: 'bg-[#4DB848]/10 text-[#4DB848]' },
  timesheet_lock: { label: 'ล็อค', color: 'bg-amber-100 text-amber-700' },
  edit_request_create: { label: 'ขอแก้ไข', color: 'bg-orange-100 text-orange-700' },
  edit_request_approve: { label: 'อนุมัติแก้ไข', color: 'bg-[#4DB848]/10 text-[#4DB848]' },
  edit_request_reject: { label: 'ปฏิเสธแก้ไข', color: 'bg-red-100 text-red-700' },
  user_create: { label: 'สร้างผู้ใช้', color: 'bg-blue-100 text-blue-700' },
  user_update: { label: 'แก้ไขผู้ใช้', color: 'bg-blue-100 text-blue-700' },
  user_deactivate: { label: 'ปิดผู้ใช้', color: 'bg-red-100 text-red-700' },
  project_create: { label: 'สร้างโปรเจค', color: 'bg-violet-100 text-violet-700' },
  project_update: { label: 'แก้ไขโปรเจค', color: 'bg-violet-100 text-violet-700' },
  task_create: { label: 'สร้าง Task', color: 'bg-cyan-100 text-cyan-700' },
  task_update: { label: 'แก้ไข Task', color: 'bg-cyan-100 text-cyan-700' },
  holiday_create: { label: 'เพิ่มวันหยุด', color: 'bg-emerald-100 text-emerald-700' },
  holiday_update: { label: 'แก้ไขวันหยุด', color: 'bg-emerald-100 text-emerald-700' },
  holiday_delete: { label: 'ลบวันหยุด', color: 'bg-red-100 text-red-700' },
  permission_change: { label: 'เปลี่ยนสิทธิ์', color: 'bg-amber-100 text-amber-700' },
};

function formatDateTime(iso: string) {
  const d = new Date(iso);
  return `${d.getDate().toString().padStart(2,'0')}/${(d.getMonth()+1).toString().padStart(2,'0')}/${d.getFullYear()+543} ${d.getHours().toString().padStart(2,'0')}:${d.getMinutes().toString().padStart(2,'0')}`;
}

export default function LogsPage() {
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [search, setSearch] = useState('');
  const [filterAction, setFilterAction] = useState('all');

  useEffect(() => {
    fetch('/api/admin/logs').then(r => r.json()).then(setLogs);
  }, []);

  const filtered = logs.filter(l => {
    const matchSearch = l.userName.includes(search) || l.details.includes(search) || l.target.includes(search);
    const matchAction = filterAction === 'all' || l.action === filterAction;
    return matchSearch && matchAction;
  }).sort((a, b) => b.timestamp.localeCompare(a.timestamp));

  const uniqueActions = [...new Set(logs.map(l => l.action))];

  return (
    <div className="flex min-h-screen bg-slate-50">
      <AdminSidebar />
      <main className="flex-1 p-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-[#1B365D]">Audit Log</h1>
          <p className="mt-1 text-sm text-slate-500">ประวัติการทำรายการทั้งหมดในระบบ</p>
        </div>

        <div className="mb-6 flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[240px]">
            <svg className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            <input type="text" placeholder="ค้นหาชื่อ, รายละเอียด..." value={search} onChange={e => setSearch(e.target.value)} className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm focus:border-[#4DB848] focus:outline-none focus:ring-2 focus:ring-[#4DB848]/20" />
          </div>
          <select value={filterAction} onChange={e => setFilterAction(e.target.value)} className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm">
            <option value="all">ทุกประเภท</option>
            {uniqueActions.map(a => <option key={a} value={a}>{actionLabels[a]?.label || a}</option>)}
          </select>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
          <table className="w-full">
            <thead><tr className="border-b border-slate-200 bg-slate-50">
              <th className="px-5 py-3 text-left text-sm font-semibold text-slate-600">เวลา</th>
              <th className="px-5 py-3 text-left text-sm font-semibold text-slate-600">ผู้ดำเนินการ</th>
              <th className="px-5 py-3 text-left text-sm font-semibold text-slate-600">ประเภท</th>
              <th className="px-5 py-3 text-left text-sm font-semibold text-slate-600">รายละเอียด</th>
              <th className="px-5 py-3 text-left text-sm font-semibold text-slate-600">เป้าหมาย</th>
            </tr></thead>
            <tbody>
              {filtered.map(log => {
                const act = actionLabels[log.action] || { label: log.action, color: 'bg-slate-100 text-slate-600' };
                return (
                  <tr key={log.id} className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors">
                    <td className="px-5 py-3 text-sm text-slate-500 whitespace-nowrap">{formatDateTime(log.timestamp)}</td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1B365D]/10 text-xs font-bold text-[#1B365D]">{log.userName.charAt(0)}</div>
                        <span className="text-sm font-medium text-slate-700">{log.userName}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3"><span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${act.color}`}>{act.label}</span></td>
                    <td className="px-5 py-3 text-sm text-slate-600 max-w-[300px] truncate">{log.details}</td>
                    <td className="px-5 py-3"><span className="rounded bg-slate-100 px-2 py-0.5 text-xs font-mono text-slate-500">{log.target}</span></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {filtered.length === 0 && <div className="py-12 text-center text-sm text-slate-400">ไม่พบข้อมูล</div>}
        </div>
      </main>
    </div>
  );
}
