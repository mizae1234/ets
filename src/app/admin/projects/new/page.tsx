'use client';

import { useState } from 'react';
import Link from 'next/link';
import AdminSidebar from '@/components/AdminSidebar';
import { ProjectMember, ProjectPhase } from '@/lib/types';

// Demo data
const demoMembers: (ProjectMember & { name: string })[] = [
  { userId: 'u5', name: 'ประเสริฐ ทองดี', role: 'Project Director', allocation: 30, monthlyCost: 180000 },
  { userId: 'u3', name: 'วิชัย ใจดี', role: 'Project Manager', allocation: 100, monthlyCost: 120000 },
  { userId: 'u1', name: 'สมชาย มีสุข', role: 'Civil Engineer', allocation: 80, monthlyCost: 85000 },
  { userId: 'u8', name: 'พิมพ์ใจ ศรีสุข', role: 'Mechanical Engineer', allocation: 60, monthlyCost: 80000 },
  { userId: 'u7', name: 'อนุชา มั่นคง', role: 'Procurement', allocation: 40, monthlyCost: 75000 },
];

const demoPhases: ProjectPhase[] = [
  { id: 'ph1', name: 'Conceptual Design', startDate: '2026-06-01', endDate: '2026-08-31', budgetHours: 480, description: 'ออกแบบเบื้องต้น' },
  { id: 'ph2', name: 'Detailed Engineering', startDate: '2026-09-01', endDate: '2027-02-28', budgetHours: 1200, description: 'ออกแบบรายละเอียด Civil/Mech/E&I' },
  { id: 'ph3', name: 'Procurement', startDate: '2027-01-01', endDate: '2027-06-30', budgetHours: 640, description: 'จัดซื้อจัดจ้าง Equipment/EPC' },
  { id: 'ph4', name: 'Construction Support', startDate: '2027-03-01', endDate: '2027-12-31', budgetHours: 960, description: 'สนับสนุนงานก่อสร้าง' },
  { id: 'ph5', name: 'Commissioning', startDate: '2027-10-01', endDate: '2028-03-31', budgetHours: 320, description: 'ทดสอบและ Commissioning' },
];

const statusOpts = [
  { value: 'planning', label: 'Planning', color: 'bg-blue-100 text-blue-700' },
  { value: 'active', label: 'Active', color: 'bg-[#4DB848]/10 text-[#4DB848]' },
  { value: 'on-hold', label: 'On Hold', color: 'bg-amber-100 text-amber-700' },
  { value: 'completed', label: 'Completed', color: 'bg-slate-100 text-slate-500' },
];

function fmt(n: number) { return n.toLocaleString('th-TH'); }

export default function NewProjectPage() {
  const [code, setCode] = useState('11027');
  const [name, setName] = useState('Solar Farm Phase 3');
  const [desc, setDesc] = useState('โครงการพัฒนาโรงไฟฟ้าพลังงานแสงอาทิตย์ ระยะที่ 3 กำลังการผลิต 50 MW ตั้งอยู่ในพื้นที่ภาคตะวันออกเฉียงเหนือ');
  const [client, setClient] = useState('GULF Energy Development PCL');
  const [status, setStatus] = useState('planning');
  const [startDate, setStartDate] = useState('2026-06-01');
  const [endDate, setEndDate] = useState('2028-03-31');
  const [budgetHours, setBudgetHours] = useState(3600);
  const [budgetCost, setBudgetCost] = useState(25000000);
  const [members, setMembers] = useState(demoMembers);
  const [phases, setPhases] = useState(demoPhases);
  const [notes, setNotes] = useState('- ต้องประสานงานกับ PEA เรื่อง Grid Connection\n- BOI Zone 3 — สิทธิประโยชน์ทางภาษี\n- EPC Contractor: อยู่ระหว่างคัดเลือก');
  const [saved, setSaved] = useState(false);
  const [activeTab, setActiveTab] = useState<'info'|'team'|'plan'|'import'>('info');

  const totalAlloc = members.reduce((s, m) => s + (m.monthlyCost || 0) * (m.allocation / 100), 0);
  const totalPhaseHrs = phases.reduce((s, p) => s + p.budgetHours, 0);

  const handleSave = () => { setSaved(true); setTimeout(() => setSaved(false), 2000); };

  const removeMember = (uid: string) => setMembers(prev => prev.filter(m => m.userId !== uid));
  const removePhase = (pid: string) => setPhases(prev => prev.filter(p => p.id !== pid));

  const inp = "mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#4DB848] focus:outline-none focus:ring-1 focus:ring-[#4DB848]/30";
  const lbl = "text-xs font-medium text-slate-500";

  return (
    <div className="flex min-h-screen bg-slate-50">
      <AdminSidebar />
      <main className="flex-1 p-8">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/admin/projects" className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-[#1B365D]">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-[#1B365D]">สร้างโปรเจคใหม่</h1>
              <p className="mt-0.5 text-sm text-slate-400">กรอกรายละเอียดโครงการ ทีมงาน และแผนการดำเนินงาน</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {saved && <span className="text-sm font-medium text-[#4DB848]">✓ บันทึกแล้ว</span>}
            <Link href="/admin/projects" className="rounded-xl px-5 py-2.5 text-sm font-medium text-slate-500 hover:bg-slate-100">ยกเลิก</Link>
            <button onClick={handleSave} className="rounded-xl bg-[#1B365D] px-6 py-2.5 text-sm font-medium text-white shadow-lg shadow-[#1B365D]/20 hover:bg-[#264573]">บันทึกโปรเจค</button>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-6 flex gap-1 rounded-xl bg-slate-100 p-1">
          {([['info','ข้อมูลโครงการ'],['team','ทีมงาน & ค่าใช้จ่าย'],['plan','แผนงาน (Phases)'],['import','Import Plan']] as const).map(([k, l]) => (
            <button key={k} onClick={() => setActiveTab(k)} className={`flex-1 rounded-lg px-4 py-2.5 text-sm font-medium transition-all ${activeTab === k ? 'bg-white text-[#1B365D] shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}>{l}</button>
          ))}
        </div>

        {/* Tab: Project Info */}
        {activeTab === 'info' && (
          <div className="space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="mb-4 text-sm font-semibold text-[#1B365D]">ข้อมูลพื้นฐาน</h3>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div><label className={lbl}>รหัสโปรเจค *</label><input value={code} onChange={e => setCode(e.target.value)} className={inp} /></div>
                <div><label className={lbl}>ชื่อโปรเจค *</label><input value={name} onChange={e => setName(e.target.value)} className={inp} /></div>
                <div className="md:col-span-2"><label className={lbl}>รายละเอียด</label><textarea rows={3} value={desc} onChange={e => setDesc(e.target.value)} className={inp} /></div>
                <div><label className={lbl}>ลูกค้า / บริษัท</label><input value={client} onChange={e => setClient(e.target.value)} className={inp} /></div>
                <div><label className={lbl}>สถานะ</label>
                  <select value={status} onChange={e => setStatus(e.target.value)} className={inp}>
                    {statusOpts.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
                  </select>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="mb-4 text-sm font-semibold text-[#1B365D]">ระยะเวลา & งบประมาณ</h3>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
                <div><label className={lbl}>วันเริ่มต้น</label><input type="date" value={startDate} onChange={e => setStartDate(e.target.value)} className={inp} /></div>
                <div><label className={lbl}>วันสิ้นสุด</label><input type="date" value={endDate} onChange={e => setEndDate(e.target.value)} className={inp} /></div>
                <div><label className={lbl}>งบชั่วโมง (Man-Hours)</label><input type="number" value={budgetHours} onChange={e => setBudgetHours(Number(e.target.value))} className={inp} /></div>
                <div><label className={lbl}>งบประมาณ (บาท)</label><input type="number" value={budgetCost} onChange={e => setBudgetCost(Number(e.target.value))} className={inp} /></div>
              </div>
              {/* Summary cards */}
              <div className="mt-4 grid grid-cols-3 gap-3">
                <div className="rounded-xl bg-[#1B365D]/5 p-3 text-center"><div className="text-lg font-bold text-[#1B365D]">{Math.ceil((new Date(endDate).getTime() - new Date(startDate).getTime()) / (1000*60*60*24*30))} เดือน</div><div className="text-xs text-slate-400">ระยะเวลา</div></div>
                <div className="rounded-xl bg-[#4DB848]/5 p-3 text-center"><div className="text-lg font-bold text-[#4DB848]">{fmt(budgetHours)} hrs</div><div className="text-xs text-slate-400">Man-Hours</div></div>
                <div className="rounded-xl bg-amber-50 p-3 text-center"><div className="text-lg font-bold text-amber-600">฿{fmt(budgetCost)}</div><div className="text-xs text-slate-400">งบประมาณ</div></div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="mb-4 text-sm font-semibold text-[#1B365D]">หมายเหตุ</h3>
              <textarea rows={4} value={notes} onChange={e => setNotes(e.target.value)} className={inp} />
            </div>
          </div>
        )}

        {/* Tab: Team & Cost */}
        {activeTab === 'team' && (
          <div className="space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-sm font-semibold text-[#1B365D]">ทีมงานโครงการ ({members.length} คน)</h3>
                <button onClick={() => setMembers(prev => [...prev, { userId: `u_new_${Date.now()}`, name: '', role: '', allocation: 100, monthlyCost: 0 }])} className="rounded-lg bg-[#1B365D]/5 px-3 py-1.5 text-xs font-medium text-[#1B365D] hover:bg-[#1B365D]/10">+ เพิ่มสมาชิก</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead><tr className="border-b border-slate-200">
                    <th className="px-4 py-2 text-left text-xs font-semibold text-slate-500">ชื่อ</th>
                    <th className="px-4 py-2 text-left text-xs font-semibold text-slate-500">ตำแหน่งในโครงการ</th>
                    <th className="px-4 py-2 text-center text-xs font-semibold text-slate-500">Allocation %</th>
                    <th className="px-4 py-2 text-right text-xs font-semibold text-slate-500">ค่าใช้จ่าย/เดือน</th>
                    <th className="px-4 py-2 text-right text-xs font-semibold text-slate-500">ค่าจ่ายจริง/เดือน</th>
                    <th className="w-10"></th>
                  </tr></thead>
                  <tbody>
                    {members.map((m, i) => (
                      <tr key={m.userId} className="border-b border-slate-100 hover:bg-slate-50/50">
                        <td className="px-4 py-2.5"><div className="flex items-center gap-2"><div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1B365D]/10 text-xs font-bold text-[#1B365D]">{m.name?.charAt(0) || '?'}</div><span className="text-sm font-medium text-slate-700">{m.name || 'ผู้ใช้ใหม่'}</span></div></td>
                        <td className="px-4 py-2.5"><input value={m.role} onChange={e => { const n = [...members]; n[i] = {...m, role: e.target.value}; setMembers(n); }} className="w-full rounded border border-slate-200 px-2 py-1 text-sm focus:border-[#4DB848] focus:outline-none" /></td>
                        <td className="px-4 py-2.5 text-center"><input type="number" min={0} max={100} value={m.allocation} onChange={e => { const n = [...members]; n[i] = {...m, allocation: Number(e.target.value)}; setMembers(n); }} className="w-16 rounded border border-slate-200 px-2 py-1 text-center text-sm focus:border-[#4DB848] focus:outline-none" /></td>
                        <td className="px-4 py-2.5 text-right text-sm text-slate-500">฿{fmt(m.monthlyCost || 0)}</td>
                        <td className="px-4 py-2.5 text-right text-sm font-medium text-[#1B365D]">฿{fmt(Math.round((m.monthlyCost || 0) * m.allocation / 100))}</td>
                        <td className="px-2 py-2.5"><button onClick={() => removeMember(m.userId)} className="rounded p-1 text-slate-300 hover:bg-red-50 hover:text-red-500"><svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg></button></td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot><tr className="bg-slate-50 font-semibold">
                    <td colSpan={3} className="px-4 py-3 text-sm text-slate-600">รวมค่าใช้จ่ายทีมงาน / เดือน</td>
                    <td className="px-4 py-3 text-right text-sm text-slate-400">ก่อน Alloc</td>
                    <td className="px-4 py-3 text-right text-sm text-[#1B365D]">฿{fmt(Math.round(totalAlloc))}</td>
                    <td></td>
                  </tr></tfoot>
                </table>
              </div>
            </div>

            {/* Cost summary */}
            <div className="grid grid-cols-3 gap-4">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm text-center"><div className="text-xs text-slate-400 mb-1">ค่าทีม / เดือน</div><div className="text-xl font-bold text-[#1B365D]">฿{fmt(Math.round(totalAlloc))}</div></div>
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm text-center"><div className="text-xs text-slate-400 mb-1">ค่าทีมตลอดโครงการ (est.)</div><div className="text-xl font-bold text-amber-600">฿{fmt(Math.round(totalAlloc * Math.ceil((new Date(endDate).getTime() - new Date(startDate).getTime()) / (1000*60*60*24*30))))}</div></div>
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm text-center"><div className="text-xs text-slate-400 mb-1">งบคงเหลือ</div><div className="text-xl font-bold text-[#4DB848]">฿{fmt(budgetCost - Math.round(totalAlloc * Math.ceil((new Date(endDate).getTime() - new Date(startDate).getTime()) / (1000*60*60*24*30))))}</div></div>
            </div>
          </div>
        )}

        {/* Tab: Phases */}
        {activeTab === 'plan' && (
          <div className="space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-sm font-semibold text-[#1B365D]">แผนงาน / Phases ({phases.length} phases, {fmt(totalPhaseHrs)} hrs)</h3>
                <button onClick={() => setPhases(prev => [...prev, { id: `ph_${Date.now()}`, name: '', startDate: '', endDate: '', budgetHours: 0 }])} className="rounded-lg bg-[#1B365D]/5 px-3 py-1.5 text-xs font-medium text-[#1B365D] hover:bg-[#1B365D]/10">+ เพิ่ม Phase</button>
              </div>

              {/* Timeline visual */}
              <div className="mb-6 rounded-xl bg-slate-50 p-4">
                <div className="text-xs text-slate-400 mb-3">Gantt View (Simplified)</div>
                <div className="space-y-2">
                  {phases.filter(p => p.startDate && p.endDate).map(p => {
                    const projStart = new Date(startDate).getTime();
                    const projEnd = new Date(endDate).getTime();
                    const total = projEnd - projStart || 1;
                    const pStart = new Date(p.startDate).getTime();
                    const pEnd = new Date(p.endDate).getTime();
                    const left = Math.max(0, Math.min(100, ((pStart - projStart) / total) * 100));
                    const width = Math.max(2, Math.min(100 - left, ((pEnd - pStart) / total) * 100));
                    const colors = ['bg-[#1B365D]','bg-[#4DB848]','bg-amber-500','bg-blue-500','bg-violet-500'];
                    return (
                      <div key={p.id} className="flex items-center gap-3">
                        <div className="w-40 text-xs text-slate-500 truncate">{p.name}</div>
                        <div className="flex-1 h-6 rounded-full bg-slate-200 relative overflow-hidden">
                          <div className={`absolute top-0 h-full rounded-full ${colors[phases.indexOf(p) % colors.length]} opacity-80`} style={{ left: `${left}%`, width: `${width}%` }}></div>
                        </div>
                        <div className="w-16 text-right text-xs text-slate-400">{fmt(p.budgetHours)}h</div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Phase table */}
              <table className="w-full">
                <thead><tr className="border-b border-slate-200">
                  <th className="px-4 py-2 text-left text-xs font-semibold text-slate-500">Phase</th>
                  <th className="px-4 py-2 text-left text-xs font-semibold text-slate-500">เริ่ม</th>
                  <th className="px-4 py-2 text-left text-xs font-semibold text-slate-500">สิ้นสุด</th>
                  <th className="px-4 py-2 text-right text-xs font-semibold text-slate-500">Budget Hours</th>
                  <th className="px-4 py-2 text-left text-xs font-semibold text-slate-500">รายละเอียด</th>
                  <th className="w-10"></th>
                </tr></thead>
                <tbody>
                  {phases.map((p, i) => (
                    <tr key={p.id} className="border-b border-slate-100 hover:bg-slate-50/50">
                      <td className="px-4 py-2"><input value={p.name} onChange={e => { const n = [...phases]; n[i] = {...p, name: e.target.value}; setPhases(n); }} className="w-full rounded border border-slate-200 px-2 py-1 text-sm font-medium focus:border-[#4DB848] focus:outline-none" /></td>
                      <td className="px-4 py-2"><input type="date" value={p.startDate} onChange={e => { const n = [...phases]; n[i] = {...p, startDate: e.target.value}; setPhases(n); }} className="rounded border border-slate-200 px-2 py-1 text-sm focus:border-[#4DB848] focus:outline-none" /></td>
                      <td className="px-4 py-2"><input type="date" value={p.endDate} onChange={e => { const n = [...phases]; n[i] = {...p, endDate: e.target.value}; setPhases(n); }} className="rounded border border-slate-200 px-2 py-1 text-sm focus:border-[#4DB848] focus:outline-none" /></td>
                      <td className="px-4 py-2"><input type="number" value={p.budgetHours} onChange={e => { const n = [...phases]; n[i] = {...p, budgetHours: Number(e.target.value)}; setPhases(n); }} className="w-20 rounded border border-slate-200 px-2 py-1 text-right text-sm focus:border-[#4DB848] focus:outline-none" /></td>
                      <td className="px-4 py-2"><input value={p.description || ''} onChange={e => { const n = [...phases]; n[i] = {...p, description: e.target.value}; setPhases(n); }} className="w-full rounded border border-slate-200 px-2 py-1 text-sm focus:border-[#4DB848] focus:outline-none" /></td>
                      <td className="px-2 py-2"><button onClick={() => removePhase(p.id)} className="rounded p-1 text-slate-300 hover:bg-red-50 hover:text-red-500"><svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg></button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab: Import */}
        {activeTab === 'import' && (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="mb-2 text-sm font-semibold text-[#1B365D]">Import Project Plan</h3>
            <p className="mb-6 text-sm text-slate-400">อัปโหลด Excel ที่มีข้อมูล Phase, ผู้รับผิดชอบ, และ Man-Hours</p>
            <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 p-12 transition-colors hover:border-[#4DB848] hover:bg-[#4DB848]/5">
              <svg className="mb-4 h-12 w-12 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" /></svg>
              <p className="mb-2 text-sm font-medium text-slate-600">ลากไฟล์มาวาง หรือคลิกเพื่อเลือก</p>
              <p className="text-xs text-slate-400">รองรับ .xlsx, .csv — สูงสุด 10MB</p>
              <button className="mt-4 rounded-xl bg-[#1B365D] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#264573]">เลือกไฟล์</button>
            </div>
            <div className="mt-6 rounded-xl bg-slate-50 p-4">
              <div className="text-xs font-semibold text-slate-500 mb-2">รูปแบบไฟล์ที่รองรับ</div>
              <div className="text-xs text-slate-400 space-y-1">
                <p>• <strong>Column A:</strong> Phase Name</p>
                <p>• <strong>Column B:</strong> Start Date (DD/MM/YYYY)</p>
                <p>• <strong>Column C:</strong> End Date (DD/MM/YYYY)</p>
                <p>• <strong>Column D:</strong> Responsible Person (Name or Employee ID)</p>
                <p>• <strong>Column E:</strong> Role in Project</p>
                <p>• <strong>Column F:</strong> Budget Hours</p>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
