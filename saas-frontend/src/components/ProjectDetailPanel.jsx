import React from 'react';
import { StatusBadge } from './ProjectCard';

// ─── Stage Pipeline Config ────────────────────────────────────────────────────
const STAGES = ['Planning', 'Design', 'Development', 'Deployment'];

const STAGE_MAP = {
  'Planning':    0,
  'Design':      1,
  'In Progress': 2,
  'Development': 2,
  'Completed':   3,
  'Deployment':  3,
  'On Hold':     1,
  'Cancelled':   0,
};

// Icons
const PlanIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <rect x="3" y="3" width="18" height="18" rx="2" /><path d="M8 12h8M8 8h4" />
  </svg>
);
const DesignIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <path d="M12 19l7-7 3 3-7 7-3-3z" /><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
    <path d="M2 2l7.586 7.586" /><circle cx="11" cy="11" r="2" />
  </svg>
);
const DevIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
  </svg>
);
const DeployIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.67A2 2 0 012 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 14h-1a2 2 0 00-2 2v.92z" />
  </svg>
);

const STAGE_ICONS = [PlanIcon, DesignIcon, DevIcon, DeployIcon];

// ─── Team Member Avatar ───────────────────────────────────────────────────────
const AVATAR_COLORS = [
  'from-violet-500 to-indigo-600',
  'from-blue-500 to-cyan-600',
  'from-emerald-500 to-teal-600',
  'from-orange-500 to-amber-600',
  'from-pink-500 to-rose-600',
];

const TeamAvatar = ({ name, index }) => {
  const color = AVATAR_COLORS[index % AVATAR_COLORS.length];
  return (
    <div
      title={name}
      className={`w-7 h-7 rounded-full bg-gradient-to-br ${color} border-2 border-white
                  flex items-center justify-center -ml-2 first:ml-0 flex-shrink-0
                  ring-1 ring-white/50 transition-transform hover:scale-110 hover:z-10`}
    >
      <span className="text-white text-[10px] font-bold">{name[0]?.toUpperCase()}</span>
    </div>
  );
};

// ─── Milestone Row ─────────────────────────────────────────────────────────────
const Milestone = ({ label, done }) => (
  <div className="flex items-center gap-2.5">
    <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0
      ${done ? 'bg-brand-600 border-brand-600' : 'border-slate-300 bg-white'}`}>
      {done && (
        <svg width="8" height="8" viewBox="0 0 12 12" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
          <polyline points="2 6 5 9 10 3" />
        </svg>
      )}
    </div>
    <span className={`text-xs ${done ? 'text-slate-700 font-medium' : 'text-slate-500'}`}>{label}</span>
  </div>
);

// ─── Stat Card ────────────────────────────────────────────────────────────────
const StatCard = ({ value, label }) => (
  <div className="stat-card text-center">
    <p className="text-slate-900 font-bold text-lg leading-tight">{value}</p>
    <p className="text-slate-500 text-[11px] mt-0.5">{label}</p>
  </div>
);

// ─── More Options Icon ────────────────────────────────────────────────────────
const MoreIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <circle cx="12" cy="5" r="1" /><circle cx="12" cy="12" r="1" /><circle cx="12" cy="19" r="1" />
  </svg>
);

// ─── Close Icon ──────────────────────────────────────────────────────────────
const CloseIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

// ─── Main Component ───────────────────────────────────────────────────────────
const ProjectDetailPanel = ({ project, onClose }) => {
  if (!project) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center p-8">
        <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mb-4">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="1.5">
            <circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" />
          </svg>
        </div>
        <p className="text-slate-700 font-semibold text-sm">Select a project</p>
        <p className="text-slate-400 text-xs mt-1">Click any row to view project details</p>
      </div>
    );
  }

  const clientName = project.client || 'Acme Co.';
  const status = project.status || 'In Progress';
  const deadline = project.deadline
    ? new Date(project.deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    : 'Aug 30';

  const currentStageIdx = STAGE_MAP[status] ?? 1;

  // Deterministic mock team from project id/name
  const seed = project.id || 1;
  const teamNames = ['Alice', 'Bob', 'Charlie', 'Diana'].slice(0, (seed % 3) + 2);

  const milestones = [
    { label: 'Initial Setup & Planning', done: true },
    { label: `${project.name} Kickoff`, done: currentStageIdx >= 1 },
    { label: 'Development Sprint', done: currentStageIdx >= 2 },
    { label: 'Deployment & Review', done: currentStageIdx >= 3 },
  ];

  // Deterministic stats
  const metrics = Math.floor(60 + (seed * 13) % 40);
  const overtime = Math.floor(40 + (seed * 7) % 40);
  const castTime = Math.floor(45 + (seed * 11) % 35);
  const lastSegment = ((seed * 3) % 8 + 1).toFixed(2) + 'k';

  return (
    <div className="flex flex-col h-full animate-slide-in overflow-y-auto">
      {/* ── Header ── */}
      <div className="flex items-start justify-between p-5 border-b border-slate-100">
        <div>
          <h2 className="text-sm font-bold text-slate-900 leading-tight">{project.name}</h2>
          <p className="text-xs text-slate-500 mt-0.5">{clientName} · {deadline}</p>
        </div>
        <div className="flex items-center gap-1.5">
          <button className="icon-btn text-slate-400 hover:text-slate-700"><MoreIcon /></button>
          <button onClick={onClose} className="icon-btn text-slate-400 hover:text-slate-700"><CloseIcon /></button>
        </div>
      </div>

      <div className="flex-1 p-5 space-y-6">
        {/* ── Status Badge ── */}
        <div>
          <StatusBadge status={status} />
        </div>

        {/* ── Stage Pipeline ── */}
        <div>
          <p className="text-xs font-semibold text-slate-700 uppercase tracking-wider mb-3">Status Pipeline</p>
          <div className="flex items-center gap-0">
            {STAGES.map((stage, i) => {
              const StageIcon = STAGE_ICONS[i];
              const isDone = i < currentStageIdx;
              const isCurrent = i === currentStageIdx;
              const isPending = i > currentStageIdx;

              return (
                <React.Fragment key={stage}>
                  {/* Stage node */}
                  <div className="flex flex-col items-center gap-1.5 flex-shrink-0">
                    <div className={`w-7 h-7 rounded-lg flex items-center justify-center transition-all
                      ${isCurrent ? 'bg-brand-600 text-white shadow-md shadow-brand-600/30' :
                        isDone ? 'bg-brand-100 text-brand-600' :
                        'bg-slate-100 text-slate-400'}`}>
                      <StageIcon />
                    </div>
                    <span className={`text-[9px] font-semibold text-center leading-tight
                      ${isCurrent ? 'text-brand-600' : isDone ? 'text-brand-400' : 'text-slate-400'}`}>
                      {stage}
                    </span>
                  </div>

                  {/* Connector line */}
                  {i < STAGES.length - 1 && (
                    <div className={`flex-1 h-0.5 mx-1 mb-4 rounded-full transition-all
                      ${i < currentStageIdx ? 'bg-brand-400' : 'bg-slate-200'}`} />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* ── Milestones ── */}
        <div>
          <p className="text-xs font-semibold text-slate-700 uppercase tracking-wider mb-3">Project Milestones</p>
          <div className="space-y-2.5">
            {milestones.map((m, i) => (
              <Milestone key={i} label={m.label} done={m.done} />
            ))}
          </div>
        </div>

        {/* ── Team Members ── */}
        <div>
          <p className="text-xs font-semibold text-slate-700 uppercase tracking-wider mb-3">Team Members</p>
          <div className="flex items-center">
            {teamNames.map((name, i) => (
              <TeamAvatar key={name} name={name} index={i} />
            ))}
            <div className="w-7 h-7 rounded-full bg-slate-100 border-2 border-white -ml-2 flex items-center justify-center">
              <span className="text-slate-500 text-[10px] font-semibold">+{seed % 3 + 1}</span>
            </div>
          </div>
        </div>

        {/* ── Stats Grid ── */}
        <div>
          <p className="text-xs font-semibold text-slate-700 uppercase tracking-wider mb-3">Metrics</p>
          <div className="grid grid-cols-2 gap-2">
            <StatCard value={metrics} label="Total Tasks" />
            <StatCard value={`${overtime}%`} label="On Time" />
            <StatCard value={`${castTime}%`} label="Completion" />
            <StatCard value={lastSegment} label="Budget Used" />
          </div>
        </div>

        {/* ── Description ── */}
        {project.description && (
          <div>
            <p className="text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">Description</p>
            <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 rounded-lg p-3 border border-slate-100">
              {project.description}
            </p>
          </div>
        )}

        {/* ── Project ID ── */}
        <div className="pt-2 border-t border-slate-100">
          <p className="text-[10px] text-slate-400 font-mono">
            Project ID: <span className="text-slate-600">{project.id}</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetailPanel;
