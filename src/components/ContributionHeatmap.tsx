"use client";

import { useEffect, useState } from "react";

type ContributionDay = { date: string; count: number; level: number };

export default function ContributionHeatmap() {
  const [days, setDays] = useState<ContributionDay[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/github-stats")
      .then((res) => res.json())
      .then((data) => {
        if (data.contributions) {
          const recent = data.contributions.slice(-168);
          setDays(recent);
          setTotal(recent.reduce((sum: number, d: ContributionDay) => sum + d.count, 0));
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const getColor = (level: number) => {
    if (level === 0) return "bg-white/5";
    if (level === 1) return "bg-green-800/30";
    if (level === 2) return "bg-green-600/40";
    if (level === 3) return "bg-green-500/70";
    return "bg-green-400";
  };

  const weeks: ContributionDay[][] = [];
  for (let i = 0; i < days.length; i += 7) {
    weeks.push(days.slice(i, i + 7));
  }

  return (
    <div className="border border-green-500/20 rounded-xl p-6 bg-black/40">
      <div className="flex items-center justify-between mb-5">
        <p className="font-mono text-sm text-green-400">$ github --stats mridulpurohit11</p>
        <div className="flex items-center gap-2 text-xs text-neutral-500 font-mono">
          <span>less</span>
          <span className="w-3 h-3 rounded-sm bg-white/5"></span>
          <span className="w-3 h-3 rounded-sm bg-green-800/30"></span>
          <span className="w-3 h-3 rounded-sm bg-green-600/40"></span>
          <span className="w-3 h-3 rounded-sm bg-green-500/70"></span>
          <span className="w-3 h-3 rounded-sm bg-green-400"></span>
          <span>more</span>
        </div>
      </div>

      {loading ? (
        <p className="text-neutral-500 text-sm font-mono">Loading GitHub activity...</p>
      ) : days.length === 0 ? (
        <p className="text-neutral-500 text-sm font-mono">Could not load GitHub activity right now.</p>
      ) : (
        <>
          <div className="flex gap-1 overflow-x-auto">
            {weeks.map((week, w) => (
              <div key={w} className="flex flex-col gap-1">
                {week.map((day) => (
                  <div
                    key={day.date}
                    title={`${day.date}: ${day.count} contributions`}
                    className={`w-3.5 h-3.5 rounded-sm ${getColor(day.level)}`}
                  />
                ))}
              </div>
            ))}
          </div>
          <div className="flex items-center gap-6 mt-5 text-xs text-neutral-500 font-mono">
            <span>contributions_last_24_weeks: {total}</span>
          </div>
        </>
      )}
    </div>
  );
}