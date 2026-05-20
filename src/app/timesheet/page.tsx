'use client';

import { useState, useEffect, useMemo } from 'react';
import MonthSelector from '@/components/MonthSelector';
import WeekChips from '@/components/WeekChips';
import TimesheetGrid from '@/components/TimesheetGrid';
import Navbar from '@/components/Navbar';
import { WeekData, Project, Task, Department, TimesheetEntry } from '@/lib/types';
import { departments as mockDepartments } from '@/lib/mockData';

export default function TimesheetPage() {
  const [year, setYear] = useState(2026);
  const [month, setMonth] = useState(4); // 0-indexed: 4 = May
  const [weeks, setWeeks] = useState<WeekData[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [departments] = useState<Department[]>(mockDepartments);
  const [selectedWeek, setSelectedWeek] = useState(4); // W4 is current
  const [loading, setLoading] = useState(true);

  const currentWeekNumber = 4;

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const monthStr = `${year}-${String(month + 1).padStart(2, '0')}`;
        const [tsRes, projRes, taskRes] = await Promise.all([
          fetch(`/api/timesheet?userId=u1&month=${monthStr}`),
          fetch('/api/projects'),
          fetch('/api/tasks'),
        ]);
        const tsData = await tsRes.json();
        const projData = await projRes.json();
        const taskData = await taskRes.json();
        setWeeks(tsData.weeks || []);
        setProjects(projData);
        setTasks(taskData);
      } catch (err) {
        console.error('Failed to fetch data:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [year, month]);

  const handleMonthChange = (newYear: number, newMonth: number) => {
    setYear(newYear);
    setMonth(newMonth);
    setSelectedWeek(1);
  };

  const selectedWeekData = useMemo(() => weeks.find((w) => w.weekNumber === selectedWeek), [weeks, selectedWeek]);

  const handleSave = async (entries: TimesheetEntry[]) => {
    try {
      const res = await fetch('/api/timesheet/save', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: 'u1', weekStart: selectedWeekData?.weekStart, entries }),
      });
      const data = await res.json();
      if (data.success) console.log('Saved successfully');
    } catch (err) { console.error('Save failed:', err); }
  };

  const handleSubmit = async (entries: TimesheetEntry[]) => {
    try {
      const res = await fetch('/api/timesheet/save', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: 'u1', weekStart: selectedWeekData?.weekStart, entries, submitted: true }),
      });
      const data = await res.json();
      if (data.success) alert('Submitted successfully');
    } catch (err) { console.error('Submit failed:', err); }
  };

  const handleEditRequest = async (reason: string) => {
    try {
      const res = await fetch('/api/timesheet/edit-request', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: 'u1', weekStart: selectedWeekData?.weekStart, reason }),
      });
      const data = await res.json();
      if (data.success) alert(`Edit request sent (ID: ${data.requestId})`);
    } catch (err) { console.error('Edit request failed:', err); }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/20">
      <Navbar />
      <main className="mx-auto max-w-[1440px] px-4 sm:px-6 py-4 sm:py-6">
        <MonthSelector year={year} month={month} onChange={handleMonthChange} />
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="flex flex-col items-center gap-3">
              <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-200 border-t-blue-600"></div>
              <span className="text-sm text-slate-400">Loading...</span>
            </div>
          </div>
        ) : (
          <>
            <WeekChips weeks={weeks} selectedWeek={selectedWeek} onSelectWeek={setSelectedWeek} currentWeekNumber={currentWeekNumber} />
            {selectedWeekData ? (
              <div className="mt-4">
                <TimesheetGrid
                  key={`${year}-${month}-${selectedWeek}`}
                  week={selectedWeekData}
                  projects={projects}
                  departments={departments}
                  tasks={tasks}
                  onSave={handleSave}
                  onSubmit={handleSubmit}
                  onEditRequest={handleEditRequest}
                />
              </div>
            ) : (
              <div className="flex items-center justify-center rounded-xl border-2 border-dashed border-slate-200 py-16">
                <div className="text-center">
                  <div className="text-4xl">📋</div>
                <p className="mt-2 text-sm text-slate-400">No data for selected week</p>
                </div>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
