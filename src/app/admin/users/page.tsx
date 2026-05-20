'use client';

import { useState, useEffect } from 'react';
import AdminSidebar from '@/components/AdminSidebar';
import { User, Department } from '@/lib/types';

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [search, setSearch] = useState('');
  const [filterDept, setFilterDept] = useState('all');
  const [filterRole, setFilterRole] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [editUser, setEditUser] = useState<User | null>(null);

  useEffect(() => {
    fetch('/api/admin/users').then(r => r.json()).then(setUsers);
    fetch('/api/admin/departments').then(r => r.json()).then(setDepartments);
  }, []);

  const getDeptName = (id: string) => departments.find(d => d.id === id)?.name || id;
  const getManagerName = (id: string) => users.find(u => u.id === id)?.name || '—';

  const roleLabel: Record<string, string> = { admin: 'Admin', manager: 'Manager', user: 'User' };
  const roleBadge: Record<string, string> = {
    admin: 'bg-red-100 text-red-700',
    manager: 'bg-[#1B365D]/10 text-[#1B365D]',
    user: 'bg-slate-100 text-slate-600',
  };

  const filtered = users.filter(u => {
    const matchSearch = u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase());
    const matchDept = filterDept === 'all' || u.departmentId === filterDept;
    const matchRole = filterRole === 'all' || u.role === filterRole;
    return matchSearch && matchDept && matchRole;
  });

  const handleSave = () => {
    if (!editUser) return;
    if (editUser.id) {
      setUsers(prev => prev.map(u => u.id === editUser.id ? editUser : u));
    } else {
      const newUser = { ...editUser, id: `u${Date.now()}` };
      setUsers(prev => [...prev, newUser]);
    }
    setShowModal(false);
    setEditUser(null);
  };

  const newUser = (): User => ({ id: '', name: '', email: '', role: 'user', departmentId: 'd3', lineManagerId: '', isActive: true });

  return (
    <div className="flex min-h-screen bg-slate-50">
      <AdminSidebar />
      <main className="flex-1 p-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-[#1B365D]">จัดการผู้ใช้งาน (User)</h1>
          <p className="mt-1 text-sm text-slate-500">จัดการข้อมูลพนักงาน สิทธิ์การใช้งาน และ Line Manager</p>
        </div>

        {/* Filters */}
        <div className="mb-6 flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[240px]">
            <svg className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            <input type="text" placeholder="ค้นหาชื่อ หรือ email..." value={search} onChange={e => setSearch(e.target.value)} className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-700 focus:border-[#4DB848] focus:outline-none focus:ring-2 focus:ring-[#4DB848]/20" />
          </div>
          <select value={filterDept} onChange={e => setFilterDept(e.target.value)} className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-600">
            <option value="all">ทุกแผนก</option>
            {departments.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
          </select>
          <select value={filterRole} onChange={e => setFilterRole(e.target.value)} className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-600">
            <option value="all">ทุกสิทธิ์</option>
            <option value="admin">Admin</option>
            <option value="manager">Manager</option>
            <option value="user">User</option>
          </select>
          <button onClick={() => { setEditUser(newUser()); setShowModal(true); }} className="rounded-xl bg-[#1B365D] px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-[#1B365D]/20 hover:bg-[#264573] transition-all">+ เพิ่มผู้ใช้</button>
        </div>

        {/* Stats */}
        <div className="mb-6 flex gap-4">
          <div className="rounded-xl border border-slate-200 bg-white px-5 py-3"><span className="text-2xl font-bold text-[#1B365D]">{users.length}</span><span className="ml-2 text-sm text-slate-400">ทั้งหมด</span></div>
          <div className="rounded-xl border border-slate-200 bg-white px-5 py-3"><span className="text-2xl font-bold text-[#4DB848]">{users.filter(u => u.isActive).length}</span><span className="ml-2 text-sm text-slate-400">Active</span></div>
          <div className="rounded-xl border border-slate-200 bg-white px-5 py-3"><span className="text-2xl font-bold text-slate-400">{users.filter(u => !u.isActive).length}</span><span className="ml-2 text-sm text-slate-400">Inactive</span></div>
        </div>

        {/* Table */}
        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
          <table className="w-full">
            <thead><tr className="border-b border-slate-200 bg-slate-50">
              <th className="px-5 py-3 text-left text-sm font-semibold text-slate-600">ชื่อ</th>
              <th className="px-5 py-3 text-left text-sm font-semibold text-slate-600">Email</th>
              <th className="px-5 py-3 text-left text-sm font-semibold text-slate-600">แผนก</th>
              <th className="px-5 py-3 text-left text-sm font-semibold text-slate-600">สิทธิ์</th>
              <th className="px-5 py-3 text-left text-sm font-semibold text-slate-600">Line Manager</th>
              <th className="px-5 py-3 text-center text-sm font-semibold text-slate-600">สถานะ</th>
              <th className="px-5 py-3 text-center text-sm font-semibold text-slate-600">จัดการ</th>
            </tr></thead>
            <tbody>
              {filtered.map(u => (
                <tr key={u.id} className={`border-b border-slate-100 transition-colors hover:bg-slate-50/50 ${!u.isActive ? 'opacity-50' : ''}`}>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#1B365D] to-[#264573] text-xs font-bold text-white">{u.name.charAt(0)}</div>
                      <span className="text-sm font-medium text-slate-700">{u.name}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-sm text-slate-500">{u.email}</td>
                  <td className="px-5 py-3.5 text-sm text-slate-500">{getDeptName(u.departmentId)}</td>
                  <td className="px-5 py-3.5"><span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${roleBadge[u.role]}`}>{roleLabel[u.role]}</span></td>
                  <td className="px-5 py-3.5 text-sm text-slate-500">{getManagerName(u.lineManagerId)}</td>
                  <td className="px-5 py-3.5 text-center"><span className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${u.isActive ? 'bg-[#4DB848]/10 text-[#4DB848]' : 'bg-slate-100 text-slate-400'}`}>{u.isActive ? 'Active' : 'Inactive'}</span></td>
                  <td className="px-5 py-3.5 text-center">
                    <button onClick={() => { setEditUser({...u}); setShowModal(true); }} className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-[#1B365D]">
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Modal */}
        {showModal && editUser && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
            <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
              <h3 className="text-lg font-bold text-[#1B365D]">{editUser.id ? 'แก้ไขผู้ใช้' : 'เพิ่มผู้ใช้ใหม่'}</h3>
              <div className="mt-4 space-y-3">
                <div><label className="text-xs font-medium text-slate-500">ชื่อ</label><input value={editUser.name} onChange={e => setEditUser({...editUser, name: e.target.value})} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#4DB848] focus:outline-none focus:ring-1 focus:ring-[#4DB848]/30" /></div>
                <div><label className="text-xs font-medium text-slate-500">Email</label><input value={editUser.email} onChange={e => setEditUser({...editUser, email: e.target.value})} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#4DB848] focus:outline-none focus:ring-1 focus:ring-[#4DB848]/30" /></div>
                <div className="grid grid-cols-2 gap-3">
                  <div><label className="text-xs font-medium text-slate-500">แผนก</label>
                    <select value={editUser.departmentId} onChange={e => setEditUser({...editUser, departmentId: e.target.value})} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#4DB848] focus:outline-none">
                      {departments.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
                    </select>
                  </div>
                  <div><label className="text-xs font-medium text-slate-500">สิทธิ์</label>
                    <select value={editUser.role} onChange={e => setEditUser({...editUser, role: e.target.value as 'admin'|'manager'|'user'})} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#4DB848] focus:outline-none">
                      <option value="user">User</option>
                      <option value="manager">Manager</option>
                      <option value="admin">Admin</option>
                    </select>
                  </div>
                </div>
                <div><label className="text-xs font-medium text-slate-500">Line Manager</label>
                  <select value={editUser.lineManagerId} onChange={e => setEditUser({...editUser, lineManagerId: e.target.value})} className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#4DB848] focus:outline-none">
                    <option value="">— ไม่มี —</option>
                    {users.filter(u => u.id !== editUser.id && (u.role === 'manager' || u.role === 'admin')).map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
                  </select>
                </div>
                <div className="flex items-center gap-2">
                  <input type="checkbox" checked={editUser.isActive} onChange={e => setEditUser({...editUser, isActive: e.target.checked})} className="h-4 w-4 rounded border-slate-300 text-[#4DB848] focus:ring-[#4DB848]" />
                  <label className="text-sm text-slate-600">Active</label>
                </div>
              </div>
              <div className="mt-5 flex justify-end gap-3">
                <button onClick={() => { setShowModal(false); setEditUser(null); }} className="rounded-lg px-4 py-2 text-sm font-medium text-slate-500 hover:bg-slate-100">ยกเลิก</button>
                <button onClick={handleSave} className="rounded-lg bg-[#1B365D] px-5 py-2 text-sm font-medium text-white hover:bg-[#264573]">บันทึก</button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
