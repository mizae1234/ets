'use client';

import { WeekData } from '@/lib/types';

interface WeekChipsProps {
  weeks: WeekData[];
  selectedWeek: number;
  onSelectWeek: (weekNumber: number) => void;
  currentWeekNumber: number;
}

export default function WeekChips({ weeks, selectedWeek, onSelectWeek, currentWeekNumber }: WeekChipsProps) {
  const getChipStyle = (week: WeekData) => {
    const isSelected = week.weekNumber === selectedWeek;

    // Future week (no entries and not current)
    if (week.weekNumber > currentWeekNumber && week.entries.length === 0) {
      return {
        base: `border-2 border-dashed border-slate-300 bg-slate-50 text-slate-400 ${isSelected ? 'ring-2 ring-slate-400 ring-offset-2' : ''}`,
        icon: '🔒',
        hoursText: '',
      };
    }

    // Current active week
    if (week.weekNumber === currentWeekNumber && !week.isLocked) {
      return {
        base: `bg-gradient-to-r from-[#1B365D] to-[#264573] text-white shadow-lg shadow-[#1B365D]/30 ${isSelected ? 'ring-2 ring-[#1B365D] ring-offset-2' : ''}`,
        icon: '·',
        hoursText: `${week.totalHours}h`,
      };
    }

    // Completed (≥40h and locked)
    if (week.isLocked && week.totalHours >= 40) {
      return {
        base: `bg-gradient-to-r from-[#4DB848] to-[#00843D] text-white shadow-lg shadow-[#4DB848]/30 ${isSelected ? 'ring-2 ring-[#4DB848] ring-offset-2' : ''}`,
        icon: '✓',
        hoursText: `${week.totalHours}h`,
      };
    }

    // Incomplete but locked
    if (week.isLocked && week.totalHours < 40) {
      return {
        base: `bg-gradient-to-r from-amber-400 to-amber-500 text-white shadow-lg shadow-amber-200 ${isSelected ? 'ring-2 ring-amber-400 ring-offset-2' : ''}`,
        icon: '⚠',
        hoursText: `${week.totalHours}h`,
      };
    }

    // Default (unlocked, not current)
    return {
      base: `bg-white text-slate-600 shadow-sm ring-1 ring-slate-200 ${isSelected ? 'ring-2 ring-[#1B365D] ring-offset-2' : ''}`,
      icon: '',
      hoursText: `${week.totalHours}h`,
    };
  };

  return (
    <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 py-4">
      {weeks.map((week) => {
        const style = getChipStyle(week);
        return (
          <button
            key={week.weekNumber}
            onClick={() => onSelectWeek(week.weekNumber)}
            className={`inline-flex items-center gap-1.5 sm:gap-2 rounded-full px-3 sm:px-5 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold transition-all duration-200 hover:scale-105 active:scale-95 ${style.base}`}
          >
            <span>W{week.weekNumber}</span>
            {style.icon && <span>{style.icon}</span>}
            {style.hoursText && <span className="opacity-90">{style.hoursText}</span>}
          </button>
        );
      })}
    </div>
  );
}
