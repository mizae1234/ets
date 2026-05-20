'use client';

import { useState, useEffect } from 'react';
import AdminSidebar from '@/components/AdminSidebar';
import { HistoricalRecord } from '@/lib/types';

function formatWeekRange(start: string, end: string) {
  const s = new Date(start + 'T00:00:00');
  const e = new Date(end + 'T00:00:00');
  return `${s.getDate()}/${s.getMonth()+1} — ${e.getDate()}/${e.getMonth()+1}/${e.getFullYear()+543}`;
}

export default function HistoryPage() {
  const [records, setRecords] = useState<HistoricalRecord[]>([]);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  useEffect(() => {
    fetch('/api/admin/history').then(r => r.json()).then(setRecords);
  }, []);

  const statusBadge: Record<string, { label: string; color: string }> = {
    submitted: { label: 'ส่งแล้ว', color: 'bg-[#4DB848]/10 text-[#4DB848]' },
    incomplete: { label: 'ไม่ครบ', color: 'bg-amber-100 text-amber-700' },
    locked: { label: 'ล็อค', color: 'bg-slate-100 text-slate-500' },
  };

  const filtered = records.filter(r => {
    const matchSearch = r.userName.includes(search) || r.department.includes(search) || r.projectBreakdown.some(p => p.projectCode.includes(search) || p.projectName.includes(search));
    const matchStatus = filterStatus === 'all' || r.status === filterStatus;
    return matchSearch && matchStatus;
  }).sort((a, b) => b.weekStart.localeCompare(a.weekStart));

  return (
    <div className="flex min-h-screen bg-slate-50">
      <AdminSidebar />
      <main className="flex-1 p-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-[#1B365D]">ข้อมูลย้อนหลัง</h1>
          <p className="mt-1 text-sm text-slate-500">ค้นหาและดูข้อมูล Timesheet ย้อนหลังทุกพนักงาน</p>
        </div>

        <div className="mb-6 flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[240px]">
            <svg className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            <input type="text" placeholder="ค้นหาชื่อ, แผนก, โปรเจค..." value={search} onChange={e => setSearch(e.target.value)} className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm focus:border-[#4DB848] focus:outline-none focus:ring-2 focus:ring-[#4DB848]/20" />
          </div>
          <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm">
            <option value="all">ทุกสถานะ</option>
            <option value="submitted">ส่งแล้ว</option>
            <option value="incomplete">ไม่ครบ</option>
            <option value="locked">ล็อค</option>
          </select>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
          <table className="w-full">
            <thead><tr className="border-b border-slate-200 bg-slate-50">
              <th className="px-5 py-3 text-left text-sm font-semibold text-slate-600">ชื่อพนักงาน</th>
              <th className="px-5 py-3 text-left text-sm font-semibold text-slate-600">แผนก</th>
              <th className="px-5 py-3 text-left text-sm font-semibold text-slate-600">สัปดาห์</th>
              <th className="px-5 py-3 text-center text-sm font-semibold text-slate-600">ชั่วโมง</th>
              <th className="px-5 py-3 text-left text-sm font-semibold text-slate-600">โปรเจค</th>
              <th className="px-5 py-3 text-center text-sm font-semibold text-slate-600">สถานะ</th>
            </tr></thead>
            <tbody>
              {filtered.map((r, i) => {
                const badge = statusBadge[r.status];
                return (
                  <tr key={i} className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1B365D]/10 text-xs font-bold text-[#1B365D]">{r.userName.charAt(0)}</div>
                        <span className="text-sm font-medium text-slate-700">{r.userName}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3 text-sm text-slate-500">{r.department}</td>
                    <td className="px-5 py-3 text-sm text-slate-500">{formatWeekRange(r.weekStart, r.weekEnd)}</td>
                    <td className="px-5 py-3 text-center"><span className={`text-sm font-semibold ${r.totalHours >= 40 ? 'text-[#4DB848]' : 'text-amber-600'}`}>{r.totalHours}h</span></td>
                    <td className="px-5 py-3">
                      <div className="flex flex-wrap gap-1">
                        {r.projectBreakdown.map((p, j) => (
                          <span key={j} className="rounded bg-slate-100 px-2 py-0.5 text-xs text-slate-500">{p.projectCode} ({p.hours}h)</span>
                        ))}
                      </div>
                    </td>
                    <td className="px-5 py-3 text-center"><span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${badge.color}`}>{badge.label}</span></td>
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
