'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import AdminSidebar from '@/components/AdminSidebar';
import { Project } from '@/lib/types';

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [search, setSearch] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editCode, setEditCode] = useState('');
  const [editName, setEditName] = useState('');
  const [showAdd, setShowAdd] = useState(false);
  const [newCode, setNewCode] = useState('');
  const [newName, setNewName] = useState('');

  useEffect(() => {
    fetch('/api/projects').then(r => r.json()).then(setProjects);
  }, []);

  const filtered = projects.filter(p =>
    p.code.toLowerCase().includes(search.toLowerCase()) ||
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const toggleStatus = (id: string) => setProjects(prev => prev.map(p => p.id === id ? { ...p, isActive: !p.isActive } : p));

  const startEdit = (p: Project) => { setEditingId(p.id); setEditCode(p.code); setEditName(p.name); };
  const saveEdit = (id: string) => { setProjects(prev => prev.map(p => p.id === id ? { ...p, code: editCode, name: editName } : p)); setEditingId(null); };

  const addProject = () => {
    if (!newCode.trim() || !newName.trim()) return;
    setProjects(prev => [{ id: `p${Date.now()}`, code: newCode.trim(), name: newName.trim(), isActive: true }, ...prev]);
    setNewCode(''); setNewName(''); setShowAdd(false);
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <AdminSidebar />
      <main className="flex-1 p-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-[#1B365D]">จัดการโปรเจค</h1>
            <p className="mt-1 text-sm text-slate-500">จัดการรายชื่อโปรเจค ({projects.length} โปรเจค)</p>
          </div>
          <Link href="/admin/projects/new" className="inline-flex items-center gap-2 rounded-xl bg-[#1B365D] px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-[#1B365D]/20 transition-all hover:bg-[#264573] hover:shadow-xl active:scale-95">
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
            สร้างโปรเจคใหม่
          </Link>
        </div>

        <div className="mb-6 relative max-w-md">
          <svg className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="ค้นหาโปรเจค..." className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm shadow-sm focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100" />
        </div>

        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full">
            <thead><tr className="border-b border-slate-200 bg-gradient-to-r from-slate-50 to-slate-100">
              <th className="px-6 py-3.5 text-left text-sm font-semibold text-slate-600">รหัสโปรเจค</th>
              <th className="px-6 py-3.5 text-left text-sm font-semibold text-slate-600">ชื่อโปรเจค</th>
              <th className="px-6 py-3.5 text-center text-sm font-semibold text-slate-600">สถานะ</th>
              <th className="px-6 py-3.5 text-center text-sm font-semibold text-slate-600">จัดการ</th>
            </tr></thead>
            <tbody>
              {showAdd && (
                <tr className="border-b border-blue-100 bg-blue-50/50">
                  <td className="px-6 py-3"><input type="text" value={newCode} onChange={e => setNewCode(e.target.value)} placeholder="1100X" className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100" /></td>
                  <td className="px-6 py-3"><input type="text" value={newName} onChange={e => setNewName(e.target.value)} placeholder="ชื่อโปรเจค" className="w-full rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100" /></td>
                  <td className="px-6 py-3 text-center"><span className="inline-flex rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-700">Active</span></td>
                  <td className="px-6 py-3 text-center"><div className="flex justify-center gap-2"><button onClick={addProject} className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-blue-700">บันทึก</button><button onClick={() => { setShowAdd(false); setNewCode(''); setNewName(''); }} className="rounded-lg px-3 py-1.5 text-xs text-slate-500 hover:bg-slate-100">ยกเลิก</button></div></td>
                </tr>
              )}
              {filtered.map(project => (
                <tr key={project.id} className="border-b border-slate-100 transition-colors hover:bg-slate-50/50">
                  <td className="px-6 py-3.5">{editingId === project.id ? <input type="text" value={editCode} onChange={e => setEditCode(e.target.value)} className="w-full rounded-lg border border-slate-200 px-3 py-1.5 text-sm focus:border-blue-400 focus:outline-none" /> : <span className="inline-flex rounded-lg bg-slate-100 px-2.5 py-1 text-sm font-mono font-medium text-slate-600">{project.code}</span>}</td>
                  <td className="px-6 py-3.5 text-sm text-slate-700">{editingId === project.id ? <input type="text" value={editName} onChange={e => setEditName(e.target.value)} className="w-full rounded-lg border border-slate-200 px-3 py-1.5 text-sm focus:border-blue-400 focus:outline-none" /> : <span className="font-medium">{project.name}</span>}</td>
                  <td className="px-6 py-3.5 text-center"><button onClick={() => toggleStatus(project.id)} className={`inline-flex rounded-full px-3 py-1 text-xs font-medium transition-all ${project.isActive ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}>{project.isActive ? 'Active' : 'Inactive'}</button></td>
                  <td className="px-6 py-3.5 text-center">{editingId === project.id ? <div className="flex justify-center gap-2"><button onClick={() => saveEdit(project.id)} className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs text-white hover:bg-blue-700">บันทึก</button><button onClick={() => setEditingId(null)} className="rounded-lg px-3 py-1.5 text-xs text-slate-500 hover:bg-slate-100">ยกเลิก</button></div> : <div className="flex justify-center gap-2"><button onClick={() => startEdit(project)} className="rounded-lg p-1.5 text-slate-400 hover:bg-blue-50 hover:text-blue-600" title="แก้ไข"><svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg></button><button onClick={() => { if(confirm('ลบ?')) setProjects(prev => prev.filter(p => p.id !== project.id)) }} className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-500" title="ลบ"><svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg></button></div>}</td>
                </tr>
              ))}
              {filtered.length === 0 && <tr><td colSpan={4} className="px-6 py-12 text-center text-sm text-slate-400">ไม่พบโปรเจค</td></tr>}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
