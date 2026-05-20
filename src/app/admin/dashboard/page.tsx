'use client';

import { useState, useEffect } from 'react';
import AdminSidebar from '@/components/AdminSidebar';
import { DashboardStats } from '@/lib/types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const COLORS = ['#3b82f6', '#8b5cf6', '#06b6d4', '#f59e0b', '#10b981', '#ef4444'];

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);

  useEffect(() => {
    fetch('/api/admin/dashboard').then(r => r.json()).then(setStats);
  }, []);

  if (!stats) return (
    <div className="flex min-h-screen bg-slate-50">
      <AdminSidebar />
      <main className="flex-1 flex items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-200 border-t-blue-600" />
      </main>
    </div>
  );

  const metricCards = [
    { label: 'โปรเจคทั้งหมด', value: stats.totalProjects, icon: '📂', color: 'from-blue-500 to-blue-600', shadow: 'shadow-blue-200' },
    { label: 'พนักงานในระบบ', value: stats.totalEmployees, icon: '👥', color: 'from-violet-500 to-violet-600', shadow: 'shadow-violet-200' },
    { label: 'ส่งครบสัปดาห์นี้', value: `${stats.submittedThisWeek}%`, icon: '✅', color: 'from-emerald-500 to-emerald-600', shadow: 'shadow-emerald-200' },
    { label: 'ชั่วโมงรวมเดือนนี้', value: `${stats.totalHoursThisMonth.toLocaleString()}h`, icon: '⏱️', color: 'from-amber-500 to-orange-500', shadow: 'shadow-amber-200' },
  ];

  return (
    <div className="flex min-h-screen bg-slate-50">
      <AdminSidebar />
      <main className="flex-1 p-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-slate-800">แดชบอร์ด</h1>
          <p className="mt-1 text-sm text-slate-500">ภาพรวมระบบไทม์ชีท</p>
        </div>

        {/* Metric Cards */}
        <div className="mb-8 grid grid-cols-4 gap-5">
          {metricCards.map((card, i) => (
            <div key={i} className={`rounded-2xl bg-gradient-to-br ${card.color} p-5 text-white shadow-lg ${card.shadow} transition-transform hover:scale-[1.02]`}>
              <div className="flex items-center justify-between"><span className="text-2xl">{card.icon}</span></div>
              <div className="mt-3 text-3xl font-bold">{card.value}</div>
              <div className="mt-1 text-sm opacity-80">{card.label}</div>
            </div>
          ))}
        </div>

        <div className="mb-8 grid grid-cols-2 gap-6">
          {/* Chart: Hours per Project */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-lg font-bold text-slate-800">สรุปชั่วโมงต่อโปรเจค</h2>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={stats.projectHours} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="projectCode" tick={{ fontSize: 11, fill: '#64748b' }} />
                  <YAxis tick={{ fontSize: 11, fill: '#64748b' }} />
                  <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0' }} formatter={(value: number) => [`${value} ชม.`, 'ชั่วโมง']} />
                  <Bar dataKey="hours" radius={[6, 6, 0, 0]} barSize={40}>
                    {stats.projectHours.map((_, i) => (<Cell key={i} fill={COLORS[i % COLORS.length]} />))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Chart: Hours per Task Code */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-lg font-bold text-slate-800">สรุปชั่วโมงต่อ Task Code</h2>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={stats.taskCodeHours} layout="vertical" margin={{ top: 5, right: 20, left: 80, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis type="number" tick={{ fontSize: 11, fill: '#64748b' }} />
                  <YAxis type="category" dataKey="taskCode" tick={{ fontSize: 11, fill: '#64748b' }} width={70} />
                  <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0' }} formatter={(value: number) => [`${value} ชม.`, 'ชั่วโมง']} labelFormatter={(label) => { const t = stats.taskCodeHours.find(x => x.taskCode === label); return t ? `${t.taskCode} — ${t.taskName}` : label; }} />
                  <Bar dataKey="hours" radius={[0, 6, 6, 0]} barSize={24}>
                    {stats.taskCodeHours.map((_, i) => (<Cell key={i} fill={COLORS[i % COLORS.length]} />))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Employee table */}
        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-200 px-6 py-4">
            <h2 className="text-lg font-bold text-slate-800">รายชื่อพนักงานต่อโปรเจค</h2>
          </div>
          <table className="w-full">
            <thead><tr className="border-b border-slate-200 bg-slate-50">
              <th className="px-6 py-3 text-left text-sm font-semibold text-slate-600">ชื่อพนักงาน</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-slate-600">แผนก</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-slate-600">โปรเจค</th>
              <th className="px-6 py-3 text-center text-sm font-semibold text-slate-600">ชั่วโมงสัปดาห์นี้</th>
              <th className="px-6 py-3 text-center text-sm font-semibold text-slate-600">สถานะ</th>
            </tr></thead>
            <tbody>
              {stats.employeeProjects.map((emp, i) => (
                <tr key={i} className="border-b border-slate-100 transition-colors hover:bg-slate-50/50">
                  <td className="px-6 py-3.5 text-sm font-medium text-slate-700">{emp.name}</td>
                  <td className="px-6 py-3.5 text-sm text-slate-500">{emp.department}</td>
                  <td className="px-6 py-3.5"><span className="rounded-lg bg-slate-100 px-2.5 py-1 text-sm font-mono text-slate-600">{emp.project}</span></td>
                  <td className="px-6 py-3.5 text-center text-sm font-semibold text-slate-700">{emp.hoursThisWeek}h</td>
                  <td className="px-6 py-3.5 text-center"><span className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${emp.status === 'ส่งแล้ว' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>{emp.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
