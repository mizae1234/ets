'use client';

import { useState, useCallback, useMemo } from 'react';
import { WeekData, Project, Task, Department, TimesheetEntry } from '@/lib/types';
import { getWeekDates, getThaiDayShort, toISODateString, isSameDay, isWeekend, formatWeekRangeHeader, toBuddhistYear, getThaiMonthShort } from '@/lib/utils';
import AddRowForm from './AddRowForm';

interface TimesheetGridProps {
  week: WeekData;
  projects: Project[];
  departments: Department[];
  tasks: Task[];
  onSave: (entries: TimesheetEntry[]) => void;
  onSubmit: (entries: TimesheetEntry[]) => void;
  onEditRequest: (reason: string) => void;
}

interface GridRow {
  id: string;
  projectId: string;
  taskId: string;
  hours: Record<string, number>;
}

export default function TimesheetGrid({
  week,
  projects,
  departments,
  tasks,
  onSave,
  onSubmit,
  onEditRequest,
}: TimesheetGridProps) {
  const today = new Date();
  const weekDates = useMemo(() => getWeekDates(week.weekStart), [week.weekStart]);

  const buildRows = useCallback((): GridRow[] => {
    const rowMap = new Map<string, GridRow>();
    week.entries.forEach((entry) => {
      const key = `${entry.projectId}-${entry.taskId}`;
      if (!rowMap.has(key)) {
        rowMap.set(key, { id: key, projectId: entry.projectId, taskId: entry.taskId, hours: {} });
      }
      rowMap.get(key)!.hours[entry.day] = entry.hours;
    });
    return Array.from(rowMap.values());
  }, [week.entries]);

  const [rows, setRows] = useState<GridRow[]>(buildRows);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editRequestModal, setEditRequestModal] = useState(false);
  const [editReason, setEditReason] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);

  useMemo(() => {
    setRows(buildRows());
    setShowAddForm(false);
  }, [buildRows]);

  const dayTotals = useMemo(() => {
    const totals: Record<string, number> = {};
    weekDates.forEach((date) => {
      const key = toISODateString(date);
      totals[key] = rows.reduce((sum, row) => sum + (row.hours[key] || 0), 0);
    });
    return totals;
  }, [rows, weekDates]);

  const weeklyTotal = useMemo(() => Object.values(dayTotals).reduce((sum, h) => sum + h, 0), [dayTotals]);
  const rowTotal = (row: GridRow) => Object.values(row.hours).reduce((sum, h) => sum + h, 0);

  const handleCellChange = (rowId: string, day: string, value: string) => {
    const hours = value === '' ? 0 : parseFloat(value);
    if (isNaN(hours) || hours < 0) return;
    setRows((prev) =>
      prev.map((row) => {
        if (row.id !== rowId) return row;
        const newHours = { ...row.hours };
        if (hours === 0) delete newHours[day];
        else newHours[day] = hours;
        return { ...row, hours: newHours };
      })
    );
  };

  const handleAddRow = (projectId: string, taskId: string) => {
    const key = `${projectId}-${taskId}`;
    setRows((prev) => [...prev, { id: key, projectId, taskId, hours: {} }]);
    setShowAddForm(false);
  };

  const handleRemoveRow = (rowId: string) => {
    setRows((prev) => prev.filter((r) => r.id !== rowId));
  };

  const getEntries = (): TimesheetEntry[] => {
    const entries: TimesheetEntry[] = [];
    rows.forEach((row) => {
      Object.entries(row.hours).forEach(([day, hours]) => {
        if (hours > 0) entries.push({ projectId: row.projectId, taskId: row.taskId, day, hours });
      });
    });
    return entries;
  };

  const handleSave = () => {
    onSave(getEntries());
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2000);
  };

  const handleSubmit = () => { onSubmit(getEntries()); };

  const handleEditRequest = () => {
    if (editReason.trim()) {
      onEditRequest(editReason.trim());
      setEditRequestModal(false);
      setEditReason('');
    }
  };

  const existingCombinations = new Set(rows.map((r) => r.id));

  const getParentName = (id: string) => {
    const p = projects.find((p) => p.id === id);
    if (p) return { label: `${p.code} — ${p.name}`, type: 'project' as const };
    const d = departments.find((d) => d.id === id);
    if (d) return { label: `${d.code} — ${d.name}`, type: 'oh' as const };
    return { label: id, type: 'project' as const };
  };

  const getTaskName = (id: string) => {
    const t = tasks.find((t) => t.id === id);
    return t ? t.name : id;
  };
  const getTaskCode = (id: string) => {
    const t = tasks.find((t) => t.id === id);
    return t ? t.code : '';
  };
  const getTaskType = (id: string) => {
    const t = tasks.find((t) => t.id === id);
    return t?.type || 'project';
  };

  const cutoffDate = new Date(week.weekEnd);
  cutoffDate.setDate(cutoffDate.getDate() + 1);
  const cutoffStr = `วันจันทร์ที่ ${cutoffDate.getDate()} ${getThaiMonthShort(cutoffDate.getMonth())} ${toBuddhistYear(cutoffDate.getFullYear())}`;
  const shortfall = 40 - weeklyTotal;

  return (
    <div className="space-y-4">
      <div className="text-center">
        <h3 className="text-base sm:text-lg font-semibold text-[#1B365D]">
          {formatWeekRangeHeader(week.weekNumber, week.weekStart, week.weekEnd)}
        </h3>
      </div>

      {week.isLocked && (
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 sm:px-5 py-3.5">
          <div className="flex items-center gap-3 text-slate-600">
            <span className="text-xl">🔒</span>
            <span className="font-medium text-sm sm:text-base">ไทม์ชีทสัปดาห์นี้ถูกล็อคแล้ว</span>
          </div>
          <button onClick={() => setEditRequestModal(true)} className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-600 shadow-sm transition-all hover:bg-slate-50 hover:shadow-md w-full sm:w-auto">
            ขอแก้ไข
          </button>
        </div>
      )}

      {!week.isLocked && weeklyTotal < 40 && weeklyTotal > 0 && (
        <div className="rounded-xl border border-amber-200 bg-gradient-to-r from-amber-50 to-orange-50 px-4 sm:px-5 py-3.5">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 text-xl">⚠</span>
            <div>
              <p className="font-medium text-amber-800 text-sm sm:text-base">
                คุณกรอกชั่วโมงยังไม่ครบ — กรอกแล้ว {weeklyTotal} จาก 40 ชั่วโมง
                <span className="ml-1 text-amber-600">(ยังขาดอีก {shortfall} ชม.)</span>
              </p>
              <p className="mt-1 text-sm text-amber-600">Cutoff: {cutoffStr}</p>
            </div>
          </div>
        </div>
      )}

      {/* Mobile card view */}
      <div className="block sm:hidden space-y-3">
        {rows.map((row) => {
          const parent = getParentName(row.projectId);
          const taskType = getTaskType(row.taskId);
          const total = rowTotal(row);
          return (
            <div key={row.id} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className={`inline-flex rounded px-1.5 py-0.5 text-[10px] font-bold uppercase ${taskType === 'oh' ? 'bg-amber-100 text-amber-700' : 'bg-[#1B365D]/10 text-[#1B365D]'}`}>
                      {taskType === 'oh' ? 'OH' : 'PRJ'}
                    </span>
                    <span className="text-sm font-medium text-[#1B365D] truncate">{parent.label}</span>
                  </div>
                  <div className="mt-1 flex items-center gap-1.5">
                    <span className="inline-flex rounded bg-slate-100 px-1.5 py-0.5 text-xs font-medium text-slate-500">{getTaskCode(row.taskId)}</span>
                    <span className="text-xs text-slate-400 truncate">{getTaskName(row.taskId)}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 ml-2">
                  <span className={`text-lg font-bold ${total > 0 ? 'text-[#1B365D]' : 'text-slate-300'}`}>{total}h</span>
                  {!week.isLocked && (
                    <button onClick={() => handleRemoveRow(row.id)} className="rounded-lg p-1.5 text-slate-300 hover:bg-red-50 hover:text-red-500">
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                    </button>
                  )}
                </div>
              </div>
              {/* Day inputs grid - 7 cols on mobile */}
              <div className="mt-3 grid grid-cols-7 gap-1">
                {weekDates.map((date) => {
                  const dayKey = toISODateString(date);
                  const value = row.hours[dayKey];
                  const isToday = isSameDay(date, today);
                  const weekend = isWeekend(date);
                  return (
                    <div key={dayKey} className="text-center">
                      <div className={`text-[10px] font-medium ${isToday ? 'text-[#4DB848]' : weekend ? 'text-slate-300' : 'text-slate-400'}`}>
                        {getThaiDayShort(date.getDay())}
                      </div>
                      <div className={`text-[9px] mb-0.5 ${isToday ? 'text-[#4DB848]' : 'text-slate-300'}`}>{date.getDate()}</div>
                      {week.isLocked ? (
                        <div className={`rounded-md py-1 text-xs ${value ? 'font-medium text-slate-700 bg-slate-50' : 'text-slate-200'}`}>{value || '—'}</div>
                      ) : (
                        <input type="number" min="0" step="0.5" value={value || ''} placeholder="—"
                          onChange={(e) => handleCellChange(row.id, dayKey, e.target.value)}
                          className="w-full rounded-md border border-slate-200 bg-white px-0.5 py-1 text-center text-xs text-slate-700 placeholder-slate-300 focus:border-[#4DB848] focus:outline-none focus:ring-1 focus:ring-[#4DB848]/30" />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Desktop table view */}
      <div className="hidden sm:block timesheet-grid-wrapper overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-slate-200 bg-gradient-to-r from-slate-50 to-slate-100">
              <th className="sticky left-0 z-10 min-w-[320px] border-r border-slate-200 bg-gradient-to-r from-slate-50 to-slate-100 px-4 py-3 text-left text-sm font-semibold text-[#1B365D]">
                โปรเจค / งาน
              </th>
              {weekDates.map((date) => {
                const isToday = isSameDay(date, today);
                const weekend = isWeekend(date);
                return (
                  <th key={toISODateString(date)} className={`min-w-[80px] px-2 py-3 text-center text-sm font-semibold ${isToday ? 'bg-[#4DB848]/10 text-[#4DB848]' : weekend ? 'bg-slate-100/80 text-slate-400' : 'text-[#1B365D]/70'}`}>
                    <div>{getThaiDayShort(date.getDay())}</div>
                    <div className={`text-xs ${isToday ? 'text-[#4DB848]' : 'text-slate-400'}`}>{date.getDate()}</div>
                  </th>
                );
              })}
              <th className="min-w-[70px] border-l border-slate-200 px-3 py-3 text-center text-sm font-semibold text-[#1B365D]">รวม</th>
              {!week.isLocked && <th className="w-10 px-2 py-3"></th>}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => {
              const parent = getParentName(row.projectId);
              const taskType = getTaskType(row.taskId);
              return (
                <tr key={row.id} className="border-b border-slate-100 transition-colors hover:bg-slate-50/50">
                  <td className="sticky left-0 z-10 border-r border-slate-200 bg-white px-4 py-2.5">
                    <div className="flex items-center gap-2">
                      <span className={`inline-flex rounded px-1.5 py-0.5 text-[10px] font-bold uppercase ${taskType === 'oh' ? 'bg-amber-100 text-amber-700' : 'bg-[#1B365D]/10 text-[#1B365D]'}`}>
                        {taskType === 'oh' ? 'OH' : 'PRJ'}
                      </span>
                      <span className="text-sm font-medium text-[#1B365D]">{parent.label}</span>
                    </div>
                    <div className="mt-0.5 flex items-center gap-1.5 pl-8">
                      <span className="inline-flex rounded bg-slate-100 px-1.5 py-0.5 text-xs font-medium text-slate-500">{getTaskCode(row.taskId)}</span>
                      <span className="text-xs text-slate-400">{getTaskName(row.taskId)}</span>
                    </div>
                  </td>
                  {weekDates.map((date) => {
                    const dayKey = toISODateString(date);
                    const value = row.hours[dayKey];
                    const isToday = isSameDay(date, today);
                    const weekend = isWeekend(date);
                    return (
                      <td key={dayKey} className={`px-1 py-1.5 text-center ${isToday ? 'bg-[#4DB848]/5' : weekend ? 'bg-slate-50/80' : ''}`}>
                        {week.isLocked ? (
                          <div className={`rounded-lg px-2 py-1.5 text-sm ${value ? 'font-medium text-slate-700' : 'text-slate-300'}`}>{value || '—'}</div>
                        ) : (
                          <input type="number" min="0" step="0.5" value={value || ''} placeholder="—"
                            onChange={(e) => handleCellChange(row.id, dayKey, e.target.value)}
                            className="w-full rounded-lg border border-transparent bg-transparent px-2 py-1.5 text-center text-sm text-slate-700 placeholder-slate-300 transition-all focus:border-[#4DB848] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#4DB848]/20 hover:border-slate-200 hover:bg-white"
                            tabIndex={0} />
                        )}
                      </td>
                    );
                  })}
                  <td className="border-l border-slate-200 px-3 py-2.5 text-center">
                    <span className={`text-sm font-semibold ${rowTotal(row) > 0 ? 'text-[#1B365D]' : 'text-slate-300'}`}>{rowTotal(row) || '—'}</span>
                  </td>
                  {!week.isLocked && (
                    <td className="px-2 py-2.5 text-center">
                      <button onClick={() => handleRemoveRow(row.id)} className="rounded-lg p-1.5 text-slate-300 transition-all hover:bg-red-50 hover:text-red-500" title="ลบรายการ">
                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                      </button>
                    </td>
                  )}
                </tr>
              );
            })}
            {/* Totals row */}
            <tr className="border-t-2 border-slate-200 bg-gradient-to-r from-slate-50 to-slate-100">
              <td className="sticky left-0 z-10 border-r border-slate-200 bg-gradient-to-r from-slate-50 to-slate-100 px-4 py-3 text-sm font-bold text-[#1B365D]">รวมชั่วโมง</td>
              {weekDates.map((date) => {
                const dayKey = toISODateString(date);
                const total = dayTotals[dayKey] || 0;
                const isToday = isSameDay(date, today);
                return (
                  <td key={dayKey} className={`px-2 py-3 text-center text-sm font-bold ${isToday ? 'bg-[#4DB848]/10 text-[#4DB848]' : total > 0 ? 'text-[#1B365D]' : 'text-slate-300'}`}>{total || '—'}</td>
                );
              })}
              <td className="border-l border-slate-200 px-3 py-3 text-center">
                <span className={`text-sm font-bold ${weeklyTotal >= 40 ? 'text-[#4DB848]' : 'text-[#1B365D]'}`}>{weeklyTotal}</span>
              </td>
              {!week.isLocked && <td></td>}
            </tr>
          </tbody>
        </table>
      </div>

      {/* Add row button */}
      {!week.isLocked && !showAddForm && (
        <button onClick={() => setShowAddForm(true)} className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-500 transition-all hover:border-[#4DB848]/50 hover:bg-[#4DB848]/5 hover:text-[#4DB848]">
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
          เพิ่ม project / งาน
        </button>
      )}

      {!week.isLocked && showAddForm && (
        <AddRowForm projects={projects} departments={departments} tasks={tasks} existingCombinations={existingCombinations} onAdd={handleAddRow} onCancel={() => setShowAddForm(false)} />
      )}

      {/* Weekly total and actions */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 sm:px-6 py-4 shadow-sm">
        <div className="text-base font-semibold text-[#1B365D]">
          รวมทั้งสัปดาห์: <span className={weeklyTotal >= 40 ? 'text-[#4DB848]' : 'text-[#1B365D]'}>{weeklyTotal}</span>
          <span className="text-slate-400"> / 40 ชม.</span>
        </div>
        {savedNotice && (
          <div className="flex items-center gap-2 text-sm font-medium text-[#4DB848]">
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
            บันทึกแล้ว
          </div>
        )}
        {!week.isLocked && (
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button onClick={handleSave} className="flex-1 sm:flex-none rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-medium text-slate-600 shadow-sm transition-all hover:bg-slate-50 hover:shadow-md active:scale-95">บันทึกร่าง</button>
            <button onClick={handleSubmit} className="flex-1 sm:flex-none rounded-xl bg-gradient-to-r from-[#1B365D] to-[#264573] px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-[#1B365D]/20 transition-all hover:from-[#264573] hover:to-[#1B365D] hover:shadow-xl active:scale-95">ส่งข้อมูล</button>
          </div>
        )}
      </div>

      {/* Edit Request Modal */}
      {editRequestModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <h3 className="text-lg font-bold text-[#1B365D]">ขอแก้ไขไทม์ชีท</h3>
            <p className="mt-1 text-sm text-slate-500">สัปดาห์ที่ {week.weekNumber} (ล็อคแล้ว)</p>
            <textarea value={editReason} onChange={(e) => setEditReason(e.target.value)} placeholder="ระบุเหตุผลที่ต้องการแก้ไข..." className="mt-4 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-700 placeholder-slate-400 focus:border-[#4DB848] focus:outline-none focus:ring-2 focus:ring-[#4DB848]/20" rows={4} />
            <div className="mt-4 flex justify-end gap-3">
              <button onClick={() => { setEditRequestModal(false); setEditReason(''); }} className="rounded-lg px-4 py-2 text-sm font-medium text-slate-500 hover:bg-slate-100">ยกเลิก</button>
              <button onClick={handleEditRequest} disabled={!editReason.trim()} className="rounded-lg bg-[#1B365D] px-4 py-2 text-sm font-medium text-white shadow-sm transition-all hover:bg-[#264573] disabled:opacity-40">ส่งคำขอ</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
