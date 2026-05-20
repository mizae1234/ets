'use client';

import { useState } from 'react';
import AdminSidebar from '@/components/AdminSidebar';

const reportTypes = [
  { id: 'timesheet_detail', name: 'Timesheet รายบุคคล', desc: 'ข้อมูล timesheet รายสัปดาห์ แยกตามพนักงาน', icon: '📋' },
  { id: 'project_hours', name: 'ชั่วโมงต่อโปรเจค', desc: 'สรุปชั่วโมงทำงานรายโปรเจค (weekly / cumulative)', icon: '📊' },
  { id: 'task_code_hours', name: 'ชั่วโมงต่อ Task Code', desc: 'สรุปชั่วโมงแยกตาม Task Code', icon: '📈' },
  { id: 'employee_summary', name: 'สรุปพนักงาน', desc: 'รายชื่อพนักงานพร้อมชั่วโมงรวมต่อเดือน', icon: '👥' },
  { id: 'incomplete_weeks', name: 'สัปดาห์ที่ยังไม่ครบ', desc: 'รายการสัปดาห์ที่กรอกไม่ครบ 40 ชม.', icon: '⚠️' },
];

export default function ReportsPage() {
  const [selectedReport, setSelectedReport] = useState('');
  const [dateFrom, setDateFrom] = useState('2026-05-01');
  const [dateTo, setDateTo] = useState('2026-05-31');
  const [exporting, setExporting] = useState(false);

  const handleExport = async () => {
    if (!selectedReport) { alert('กรุณาเลือกประเภทรายงาน'); return; }
    setExporting(true);
    // Simulate export delay (will be replaced with real xlsx generation)
    await new Promise(r => setTimeout(r, 1500));
    alert(`Export "${reportTypes.find(r => r.id === selectedReport)?.name}" สำเร็จ\n\nหมายเหตุ: ฟีเจอร์นี้จะเชื่อมต่อกับ xlsx library เมื่อต่อ database`);
    setExporting(false);
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <AdminSidebar />
      <main className="flex-1 p-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-[#1B365D]">รายงาน / Excel Export</h1>
          <p className="mt-1 text-sm text-slate-500">Export ข้อมูลเป็นไฟล์ Excel (.xlsx)</p>
        </div>

        {/* Report selection */}
        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {reportTypes.map(rt => (
            <button key={rt.id} onClick={() => setSelectedReport(rt.id)}
              className={`rounded-2xl border-2 p-5 text-left transition-all ${selectedReport === rt.id ? 'border-[#1B365D] bg-[#1B365D]/5 shadow-md' : 'border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm'}`}>
              <div className="text-2xl mb-2">{rt.icon}</div>
              <div className={`text-sm font-semibold ${selectedReport === rt.id ? 'text-[#1B365D]' : 'text-slate-700'}`}>{rt.name}</div>
              <div className="mt-1 text-xs text-slate-400">{rt.desc}</div>
            </button>
          ))}
        </div>

        {/* Date range */}
        <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h3 className="text-sm font-semibold text-[#1B365D] mb-3">ช่วงเวลา</h3>
          <div className="flex items-center gap-4">
            <div>
              <label className="text-xs text-slate-400">จากวันที่</label>
              <input type="date" value={dateFrom} onChange={e => setDateFrom(e.target.value)} className="mt-1 block rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#4DB848] focus:outline-none" />
            </div>
            <span className="mt-5 text-slate-300">→</span>
            <div>
              <label className="text-xs text-slate-400">ถึงวันที่</label>
              <input type="date" value={dateTo} onChange={e => setDateTo(e.target.value)} className="mt-1 block rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#4DB848] focus:outline-none" />
            </div>
          </div>
        </div>

        {/* Export button */}
        <button onClick={handleExport} disabled={!selectedReport || exporting}
          className="rounded-xl bg-gradient-to-r from-[#1B365D] to-[#264573] px-8 py-3 text-sm font-medium text-white shadow-lg shadow-[#1B365D]/20 transition-all hover:shadow-xl disabled:opacity-40 flex items-center gap-2">
          {exporting ? (
            <><div className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" /> กำลัง Export...</>
          ) : (
            <><svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg> Export Excel</>
          )}
        </button>
      </main>
    </div>
  );
}
