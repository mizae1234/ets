'use client';

import { useState } from 'react';
import { Project, Task, Department } from '@/lib/types';

interface AddRowFormProps {
  projects: Project[];
  departments: Department[];
  tasks: Task[];
  existingCombinations: Set<string>;
  onAdd: (projectOrDeptId: string, taskId: string) => void;
  onCancel: () => void;
}

export default function AddRowForm({ projects, departments, tasks, existingCombinations, onAdd, onCancel }: AddRowFormProps) {
  const [entryType, setEntryType] = useState<'project' | 'oh'>('project');
  const [selectedProject, setSelectedProject] = useState('');
  const [selectedDept, setSelectedDept] = useState('');
  const [selectedTask, setSelectedTask] = useState('');

  const activeProjects = projects.filter(p => p.isActive);
  const activeDepts = departments.filter(d => d.isActive);

  // Filter tasks by type
  const filteredTasks = tasks.filter(t => t.isActive && t.type === entryType);

  // Group tasks by category
  const tasksByCategory = filteredTasks.reduce<Record<string, Task[]>>((acc, task) => {
    if (!acc[task.category]) acc[task.category] = [];
    acc[task.category].push(task);
    return acc;
  }, {});

  const parentId = entryType === 'project' ? selectedProject : selectedDept;
  const isDuplicate = parentId && selectedTask && existingCombinations.has(`${parentId}-${selectedTask}`);

  const handleSubmit = () => {
    if (parentId && selectedTask && !isDuplicate) {
      onAdd(parentId, selectedTask);
      setSelectedProject('');
      setSelectedDept('');
      setSelectedTask('');
    }
  };

  const handleTypeChange = (type: 'project' | 'oh') => {
    setEntryType(type);
    setSelectedTask('');
    setSelectedProject('');
    setSelectedDept('');
  };

  return (
    <div className="mt-3 rounded-xl border border-blue-100 bg-blue-50/50 p-4 backdrop-blur-sm">
      <div className="flex items-center gap-4 mb-3">
        <div className="flex items-center gap-2 text-sm font-medium text-blue-700">
          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          เพิ่มรายการ
        </div>

        {/* Type toggle */}
        <div className="flex rounded-lg border border-slate-200 bg-white p-0.5">
          <button
            onClick={() => handleTypeChange('project')}
            className={`rounded-md px-3 py-1 text-xs font-medium transition-all ${
              entryType === 'project'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            Project Task
          </button>
          <button
            onClick={() => handleTypeChange('oh')}
            className={`rounded-md px-3 py-1 text-xs font-medium transition-all ${
              entryType === 'oh'
                ? 'bg-amber-500 text-white shadow-sm'
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            OH Task
          </button>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* Project or Department selector */}
        {entryType === 'project' ? (
          <select
            value={selectedProject}
            onChange={(e) => setSelectedProject(e.target.value)}
            className="min-w-[240px] rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 shadow-sm transition-all focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100"
          >
            <option value="">เลือกโปรเจค</option>
            {activeProjects.map((p) => (
              <option key={p.id} value={p.id}>
                {p.code} — {p.name}
              </option>
            ))}
          </select>
        ) : (
          <select
            value={selectedDept}
            onChange={(e) => setSelectedDept(e.target.value)}
            className="min-w-[240px] rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 shadow-sm transition-all focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100"
          >
            <option value="">เลือก Department</option>
            {activeDepts.map((d) => (
              <option key={d.id} value={d.id}>
                {d.code} — {d.name}
              </option>
            ))}
          </select>
        )}

        {/* Task selector grouped by category */}
        <select
          value={selectedTask}
          onChange={(e) => setSelectedTask(e.target.value)}
          className="min-w-[320px] rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 shadow-sm transition-all focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100"
        >
          <option value="">เลือกงาน</option>
          {Object.entries(tasksByCategory).map(([category, categoryTasks]) => (
            <optgroup key={category} label={category}>
              {categoryTasks.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.code} — {t.name}
                </option>
              ))}
            </optgroup>
          ))}
        </select>

        <button
          onClick={handleSubmit}
          disabled={!parentId || !selectedTask || !!isDuplicate}
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-all hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
        >
          เพิ่ม
        </button>

        <button
          onClick={onCancel}
          className="rounded-lg px-3 py-2 text-sm text-slate-500 transition-all hover:bg-slate-100"
        >
          ยกเลิก
        </button>

        {isDuplicate && (
          <span className="text-sm text-red-500">รายการนี้มีอยู่แล้ว</span>
        )}
      </div>
    </div>
  );
}
