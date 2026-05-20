'use client';

import { useState, useEffect } from 'react';
import AdminSidebar from '@/components/AdminSidebar';
import { Holiday } from '@/lib/types';

const thaiMonths = ['ม.ค.','ก.พ.','มี.ค.','เม.ย.','พ.ค.','มิ.ย.','ก.ค.','ส.ค.','ก.ย.','ต.ค.','พ.ย.','ธ.ค.'];

function formatThaiDate(iso: string) {
  const d = new Date(iso + 'T00:00:00');
  return `${d.getDate()} ${thaiMonths[d.getMonth()]} ${d.getFullYear() + 543}`;
}

export default function HolidaysPage() {
  const [holidays, setHolidays] = useState<Holiday[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState<Holiday | null>(null);
  const [filterYear, setFilterYear] = useState('2026');

  useEffect(() => {
    fetch('/api/admin/holidays').then(r => r.json()).then(setHolidays);
  }, []);

  const filtered = holidays.filter(h => h.date.startsWith(filterYear));
  const sorted = [...filtered].sort((a, b) => a.date.localeCompare(b.date));

  const newHoliday = (): Holiday => ({ id: '', date: '', name: '', isRecurring: false });

  const handleSave = () => {
    if (!editItem || !editItem.date || !editItem.name) return;
    if (editItem.id) {
      setHolidays(prev => prev.map(h => h.id === editItem.id ? editItem : h));
    } else {
      setHolidays(prev => [...prev, { ...editItem, id: `h${Date.now()}` }]);
    }
    setShowModal(false);
    setEditItem(null);
  };

  const handleDelete = (id: string) => {
    if (confirm('ต้องการลบวันหยุดนี้?')) {
      setHolidays(prev => prev.filter(h => h.id !== id));
    }
  };

  // Group by month
  const byMonth: Record<number, Holiday[]> = {};
  sorted.forEach(h => {
    const m = new Date(h.date + 'T00:00:00').getMonth();
    if (!byMonth[m]) byMonth[m] = [];
    byMonth[m].push(h);
  });

  return (
    <div className="flex min-h-screen bg-slate-50">
      <AdminSidebar />
      <main className="flex-1 p-8">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-[#1B365D]">วันหยุดบริษัท</h1>
            <p className="mt-1 text-sm text-slate-500">กำหนดปฏิทินวันหยุดประจำปี — ใช้คำนวณ cut-off อัตโนมัติ</p>
          </div>
          <div className="flex items-center gap-3">
            <select value={filterYear} onChange={e => setFilterYear(e.target.value)} className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm">
              <option value="2026">พ.ศ. 2569</option>
              <option value="2027">พ.ศ. 2570</option>
            </select>
            <button onClick={() => { setEditItem(newHoliday()); setShowModal(true); }} className="rounded-xl bg-[#1B365D] px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-[#1B365D]/20 hover:bg-[#264573]">+ เพิ่มวันหยุด</button>
          </div>
        </div>

        {/* Stats */}
        <div className="mb-6 flex gap-4">
          <div className="rounded-xl border border-slate-200 bg-white px-5 py-3"><span className="text-2xl font-bold text-[#1B365D]">{filtered.length}</span><span className="ml-2 text-sm text-slate-400">วันหยุดทั้งหมด</span></div>
          <div className="rounded-xl border border-slate-200 bg-white px-5 py-3"><span className="text-2xl font-bold text-[#4DB848]">{filtered.filter(h => h.isRecurring).length}</span><span className="ml-2 text-sm text-slate-400">วันหยุดประจำ</span></div>
        </div>

        {/* Calendar list grouped by month */}
        <div className="space-y-4">
          {Object.entries(byMonth).sort(([a],[b]) => Number(a) - Number(b)).map(([monthIdx, items]) => (
            <div key={monthIdx} className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
              <div className="border-b border-slate-100 bg-slate-50 px-5 py-3">
                <h3 className="font-semibold text-[#1B365D]">{thaiMonths[Number(monthIdx)].replace('.','')}</h3>
              </div>
              <div className="divide-y divide-slate-100">
                {items.map(h => (
                  <div key={h.id} className="flex items-center justify-between px-5 py-3 hover:bg-slate-50/50 transition-colors">
                    <div className="flex items-center gap-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1B365D]/5 text-sm font-bold text-[#1B365D]">
                        {new Date(h.date + 'T00:00:00').getDate()}
                      </div>
                      <div>
                        <div className="text-sm font-medium text-slate-700">{h.name}</div>
                        <div className="text-xs text-slate-400">{formatThaiDate(h.date)}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      {h.isRecurring && <span className="rounded-full bg-[#4DB848]/10 px-2.5 py-1 text-xs font-medium text-[#4DB848]">ประจำทุกปี</span>}
                      <button onClick={() => { setEditItem({...h}); setShowModal(true); }} className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-[#1B365D]">
                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                      </button>
                      <button onClick={() => handleDelete(h.id)} className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-500">
                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Modal */}
        {showModal && editItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
            <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
              <h3 className="text-lg font-bold text-[#1B365D]">{editItem.id ? 'แก้ไขวันหยุด' : 'เพิ่มวันหยุดใหม่'}</h3>
              <div className="mt-4 space-y-3">
                <div><label className="text-xs font-medium text-slate-500">ชื่อวันหยุด</label><input value={editItem.name} onChange={e => setEditItem({...editItem, name: e.target.value})} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#4DB848] focus:outline-none focus:ring-1 focus:ring-[#4DB848]/30" placeholder="เช่น วันสงกรานต์" /></div>
                <div><label className="text-xs font-medium text-slate-500">วันที่</label><input type="date" value={editItem.date} onChange={e => setEditItem({...editItem, date: e.target.value})} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#4DB848] focus:outline-none" /></div>
                <div className="flex items-center gap-2">
                  <input type="checkbox" checked={editItem.isRecurring} onChange={e => setEditItem({...editItem, isRecurring: e.target.checked})} className="h-4 w-4 rounded border-slate-300 text-[#4DB848] focus:ring-[#4DB848]" />
                  <label className="text-sm text-slate-600">หยุดประจำทุกปี (วันเดียวกันทุกปี)</label>
                </div>
              </div>
              <div className="mt-5 flex justify-end gap-3">
                <button onClick={() => { setShowModal(false); setEditItem(null); }} className="rounded-lg px-4 py-2 text-sm font-medium text-slate-500 hover:bg-slate-100">ยกเลิก</button>
                <button onClick={handleSave} disabled={!editItem.name || !editItem.date} className="rounded-lg bg-[#1B365D] px-5 py-2 text-sm font-medium text-white hover:bg-[#264573] disabled:opacity-40">บันทึก</button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
