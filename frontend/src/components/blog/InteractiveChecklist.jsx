import React, { useState, useEffect, useMemo } from 'react';
import { CheckSquare, Square, RotateCcw, ClipboardCheck } from 'lucide-react';

export default function InteractiveChecklist({ checklist }) {
  if (!checklist || !Array.isArray(checklist.groups)) return null;

  const storageKey = `colway_checklist_${checklist.id}`;

  const allItems = useMemo(
    () => checklist.groups.flatMap((g) => g.items || []),
    [checklist.groups]
  );

  const [checkedMap, setCheckedMap] = useState(() => {
    try {
      const saved = window.localStorage.getItem(storageKey);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(checkedMap));
    } catch {
      // Ignore storage quota or private-mode restrictions
    }
  }, [checkedMap, storageKey]);

  const toggleItem = (itemId) => {
    setCheckedMap((prev) => ({
      ...prev,
      [itemId]: !prev[itemId],
    }));
  };

  const resetAll = () => {
    setCheckedMap({});
  };

  const completedCount = allItems.filter((item) => checkedMap[item.id]).length;
  const totalCount = allItems.length;
  const progressPct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <div className="my-8 rounded-3xl bg-[#fcfbf9] border border-stone-200/90 p-6 sm:p-8 shadow-xs">
      {/* Header & Progress Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-stone-200">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-[#ff7a18] font-bold mb-1">
            <ClipboardCheck size={14} />
            <span>Interactive Field Checklist</span>
          </div>
          <h4 className="text-xl font-extrabold text-[#11110f]">
            {checklist.title}
          </h4>
          {checklist.description && (
            <p className="text-xs sm:text-sm text-stone-600 mt-1">
              {checklist.description}
            </p>
          )}
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <span className="px-3 py-1.5 rounded-full bg-white border border-stone-200 text-xs font-bold text-[#1a365d]">
            {completedCount} / {totalCount} ready ({progressPct}%)
          </span>
          {completedCount > 0 && (
            <button
              type="button"
              onClick={resetAll}
              className="inline-flex items-center gap-1 text-xs font-semibold text-stone-500 hover:text-red-600 transition-colors"
              title="Clear ticked items"
            >
              <RotateCcw size={13} />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {/* Progress Track */}
      <div className="w-full h-2 bg-stone-200 rounded-full overflow-hidden mt-4 mb-6">
        <div
          className="h-full bg-gradient-to-r from-[#ff7a18] to-emerald-500 transition-all duration-300"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Checklist Groups */}
      <div className="space-y-6">
        {checklist.groups.map((group, gIdx) => (
          <div key={gIdx}>
            <h5 className="text-xs font-mono uppercase tracking-wider font-bold text-[#1a365d] mb-3">
              {group.groupTitle}
            </h5>
            <ul className="space-y-2.5">
              {(group.items || []).map((item) => {
                const isDone = Boolean(checkedMap[item.id]);
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      className={`w-full text-left p-3.5 rounded-2xl border transition-all flex items-start gap-3 ${
                        isDone
                          ? 'bg-emerald-50/60 border-emerald-200 text-stone-500'
                          : 'bg-white border-stone-200/80 hover:border-[#ff7a18]/50 text-stone-800'
                      }`}
                    >
                      <span className="mt-0.5 shrink-0">
                        {isDone ? (
                          <CheckSquare size={18} className="text-emerald-600" />
                        ) : (
                          <Square size={18} className="text-stone-400" />
                        )}
                      </span>
                      <span className="flex-1">
                        <span
                          className={`block text-sm font-semibold leading-snug ${
                            isDone ? 'line-through text-stone-500' : 'text-[#11110f]'
                          }`}
                        >
                          {item.label}
                        </span>
                        {item.note && (
                          <span className="block text-xs text-stone-500 mt-1 leading-relaxed">
                            {item.note}
                          </span>
                        )}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
