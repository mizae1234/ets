'use client';

import { useState, useEffect, useMemo } from 'react';
import AdminSidebar from '@/components/AdminSidebar';
import { Task } from '@/lib/types';

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'oh' | 'project'>('all');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');

  useEffect(() => {
    fetch('/api/tasks').then(r => r.json()).then(setTasks);
  }, []);

  const filtered = useMemo(() => {
    return tasks.filter(t => {
      const matchSearch = t.code.toLowerCase().includes(search.toLowerCase()) || t.name.toLowerCase().includes(search.toLowerCase()) || t.category.toLowerCase().includes(search.toLowerCase());
      const matchType = filterType === 'all' || t.type === filterType;
      return matchSearch && matchType;
    });
  }, [tasks, search, filterType]);

  // Group by category
  const groupedTasks = useMemo(() => {
    const groups: Record<string, Task[]> = {};
    filtered.forEach(t => {
      if (!groups[t.category]) groups[t.category] = [];
      groups[t.category].push(t);
    });
    return groups;
  }, [filtered]);

  const toggleStatus = (id: string) => setTasks(prev => prev.map(t => t.id === id ? { ...t, isActive: !t.isActive } : t));

  const startEdit = (t: Task) => { setEditingId(t.id); setEditName(t.name); };
  const saveEdit = (id: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, name: editName } : t));
    setEditingId(null);
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <AdminSidebar />
      <main className="flex-1 p-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-slate-800">จัดการงาน (Task)</h1>
          <p className="mt-1 text-sm text-slate-500">จัดการ Task Code — แบ่งเป็น OH Task และ Project Task</p>
        </div>

        {/* Filters */}
        <div className="mb-6 flex items-center gap-4">
          <div className="relative max-w-md flex-1">
            <svg className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="ค้นหา task code, ชื่อ, หรือ category..." className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm shadow-sm focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100" />
          </div>
          <div className="flex rounded-xl border border-slate-200 bg-white p-1 shadow-sm">
            {(['all', 'oh', 'project'] as const).map(type => (
              <button key={type} onClick={() => setFilterType(type)} className={`rounded-lg px-4 py-2 text-sm font-medium transition-all ${filterType === type ? (type === 'oh' ? 'bg-amber-500 text-white shadow-sm' : type === 'project' ? 'bg-blue-600 text-white shadow-sm' : 'bg-slate-800 text-white shadow-sm') : 'text-slate-500 hover:text-slate-700'}`}>
                {type === 'all' ? `ทั้งหมด (${tasks.length})` : type === 'oh' ? `OH Task (${tasks.filter(t => t.type === 'oh').length})` : `Project Task (${tasks.filter(t => t.type === 'project').length})`}
              </button>
            ))}
          </div>
        </div>

        {/* Table grouped by category */}
        <div className="space-y-6">
          {Object.entries(groupedTasks).map(([category, categoryTasks]) => (
            <div key={category} className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
              <div className="flex items-center gap-3 border-b border-slate-200 bg-gradient-to-r from-slate-50 to-slate-100 px-6 py-3">
                <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-bold uppercase ${categoryTasks[0]?.type === 'oh' ? 'bg-amber-100 text-amber-700' : 'bg-blue-100 text-blue-700'}`}>
                  {categoryTasks[0]?.type === 'oh' ? 'OH' : 'PRJ'}
                </span>
                <h3 className="text-sm font-bold text-slate-700">{category}</h3>
                <span className="text-xs text-slate-400">({categoryTasks.length} items)</span>
              </div>
              <table className="w-full">
                <thead><tr className="border-b border-slate-100 bg-slate-50/50">
                  <th className="px-6 py-2.5 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">รหัสงาน</th>
                  <th className="px-6 py-2.5 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">ชื่องาน</th>
                  <th className="px-6 py-2.5 text-center text-xs font-semibold text-slate-500 uppercase tracking-wider">สถานะ</th>
                  <th className="px-6 py-2.5 text-center text-xs font-semibold text-slate-500 uppercase tracking-wider">จัดการ</th>
                </tr></thead>
                <tbody>
                  {categoryTasks.map(task => (
                    <tr key={task.id} className="border-b border-slate-50 transition-colors hover:bg-slate-50/50">
                      <td className="px-6 py-3">
                        <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-2.5 py-1 text-sm font-mono font-medium text-slate-600">
                          {task.isFixed && <svg className="h-3.5 w-3.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>}
                          {task.code}
                        </span>
                      </td>
                      <td className="px-6 py-3 text-sm text-slate-700">
                        {editingId === task.id ? (
                          <input type="text" value={editName} onChange={e => setEditName(e.target.value)} className="w-full rounded-lg border border-slate-200 px-3 py-1.5 text-sm focus:border-blue-400 focus:outline-none" autoFocus />
                        ) : (
                          <span className="font-medium">{task.name}</span>
                        )}
                      </td>
                      <td className="px-6 py-3 text-center">
                        <button onClick={() => toggleStatus(task.id)} className={`inline-flex rounded-full px-3 py-1 text-xs font-medium transition-all ${task.isActive ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}>
                          {task.isActive ? 'Active' : 'Inactive'}
                        </button>
                      </td>
                      <td className="px-6 py-3 text-center">
                        {editingId === task.id ? (
                          <div className="flex justify-center gap-2">
                            <button onClick={() => saveEdit(task.id)} className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs text-white hover:bg-blue-700">บันทึก</button>
                            <button onClick={() => setEditingId(null)} className="rounded-lg px-3 py-1.5 text-xs text-slate-500 hover:bg-slate-100">ยกเลิก</button>
                          </div>
                        ) : (
                          <div className="flex justify-center gap-2">
                            <button onClick={() => startEdit(task)} className="rounded-lg p-1.5 text-slate-400 hover:bg-blue-50 hover:text-blue-600" title="แก้ไข">
                              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                            </button>
                            {!task.isFixed && (
                              <button onClick={() => { if(confirm('ลบ?')) setTasks(prev => prev.filter(t => t.id !== task.id)) }} className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-500" title="ลบ">
                                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                              </button>
                            )}
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
        </div>

        {Object.keys(groupedTasks).length === 0 && (
          <div className="rounded-xl border-2 border-dashed border-slate-200 py-12 text-center text-sm text-slate-400">ไม่พบงาน</div>
        )}
      </main>
    </div>
  );
}
