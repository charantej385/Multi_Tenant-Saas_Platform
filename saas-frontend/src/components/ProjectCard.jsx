import React from 'react';

// ─── Status Config ────────────────────────────────────────────────────────────
const STATUS_CONFIG = {
  'In Progress': {
    dot: 'bg-blue-500',
    badge: 'badge-blue',
    label: 'In Progress',
  },
  'Completed': {
    dot: 'bg-emerald-500',
    badge: 'badge-green',
    label: 'Completed',
  },
  'On Hold': {
    dot: 'bg-amber-500',
    badge: 'badge-amber',
    label: 'On Hold',
  },
  'Planning': {
    dot: 'bg-slate-400',
    badge: 'badge-slate',
    label: 'Planning',
  },
  'Cancelled': {
    dot: 'bg-red-500',
    badge: 'badge-red',
    label: 'Cancelled',
  },
};

const DEFAULT_STATUS = {
  dot: 'bg-slate-400',
  badge: 'badge-slate',
  label: 'Unknown',
};

// ─── Utility: Deterministic "client" color from project name ────────────────
const CLIENT_COLORS = [
  'from-violet-500 to-indigo-600',
  'from-blue-500 to-cyan-600',
  'from-emerald-500 to-teal-600',
  'from-orange-500 to-amber-600',
  'from-pink-500 to-rose-600',
  'from-indigo-500 to-purple-600',
];

const getClientColor = (name = '') => {
  const idx = name.charCodeAt(0) % CLIENT_COLORS.length;
  return CLIENT_COLORS[idx];
};

const getClientInitial = (name = '') => name[0]?.toUpperCase() || '?';

// ─── Action Icons ─────────────────────────────────────────────────────────────
const EyeIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const EditIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
    <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
  </svg>
);

const TrashIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
    <path d="M10 11v6M14 11v6" />
    <path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2" />
  </svg>
);

// ─── Status Badge Component ───────────────────────────────────────────────────
export const StatusBadge = ({ status }) => {
  const config = STATUS_CONFIG[status] || DEFAULT_STATUS;
  return (
    <span className={`badge ${config.badge}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${config.dot} flex-shrink-0`} />
      {config.label}
    </span>
  );
};

// ─── Skeleton Row ─────────────────────────────────────────────────────────────
export const SkeletonRows = ({ count = 5 }) => (
  <>
    {Array.from({ length: count }).map((_, i) => (
      <tr key={i} className="border-b border-slate-50">
        <td className="px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="skeleton w-7 h-7 rounded-lg" />
            <div className="skeleton h-3.5 w-32 rounded" />
          </div>
        </td>
        <td className="px-4 py-4"><div className="skeleton h-3.5 w-20 rounded" /></td>
        <td className="px-4 py-4"><div className="skeleton h-3.5 w-16 rounded" /></td>
        <td className="px-4 py-4"><div className="skeleton h-5 w-20 rounded-full" /></td>
        <td className="px-4 py-4 pr-6">
          <div className="flex gap-1.5">
            <div className="skeleton w-6 h-6 rounded-md" />
            <div className="skeleton w-6 h-6 rounded-md" />
            <div className="skeleton w-6 h-6 rounded-md" />
          </div>
        </td>
      </tr>
    ))}
  </>
);

// ─── Empty State ──────────────────────────────────────────────────────────────
export const EmptyState = ({ onCreateProject }) => (
  <tr>
    <td colSpan="5">
      <div className="py-16 text-center">
        <div className="w-14 h-14 bg-slate-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="1.5">
            <path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z" />
          </svg>
        </div>
        <p className="text-slate-800 font-semibold text-base">No projects yet</p>
        <p className="text-slate-500 text-sm mt-1 mb-5">Get started by creating your first project</p>
        <button
          onClick={onCreateProject}
          className="inline-flex items-center gap-2 bg-brand-600 hover:bg-brand-700 text-white
                     text-sm font-semibold px-4 py-2 rounded-lg transition-all duration-200
                     shadow-md shadow-brand-600/30 hover:shadow-lg hover:shadow-brand-600/40"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          New Project
        </button>
      </div>
    </td>
  </tr>
);

// ─── Main ProjectCard (Table Row) ─────────────────────────────────────────────
const ProjectCard = ({ project, onDelete, onSelect, isSelected }) => {
  const clientName = project.client || 'Acme Co.';
  const status = project.status || 'In Progress';
  const deadline = project.deadline
    ? new Date(project.deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    : 'Aug 30';

  const isOverdue = project.deadline && new Date(project.deadline) < new Date();

  return (
    <tr
      className={`data-table-row border-b border-slate-100 cursor-pointer transition-all duration-100 ${
        isSelected
          ? 'bg-brand-50/60 hover:bg-brand-50/80'
          : 'hover:bg-slate-50/80'
      }`}
      onClick={() => onSelect(project)}
    >
      {/* Project Name + Icon */}
      <td className="px-6 py-3.5">
        <div className="flex items-center gap-3">
          <div className={`w-7 h-7 rounded-lg bg-gradient-to-br ${getClientColor(project.name)} flex items-center justify-center flex-shrink-0`}>
            <span className="text-white text-[11px] font-bold">{getClientInitial(project.name)}</span>
          </div>
          <span className={`text-sm font-semibold ${isSelected ? 'text-brand-700' : 'text-slate-800'}`}>
            {project.name}
          </span>
        </div>
      </td>

      {/* Client */}
      <td className="px-4 py-3.5 text-sm text-slate-600 whitespace-nowrap">
        {clientName}
      </td>

      {/* Deadline */}
      <td className="px-4 py-3.5">
        <span className={`text-sm font-medium ${isOverdue ? 'text-red-600' : 'text-slate-600'}`}>
          {deadline}
        </span>
      </td>

      {/* Status */}
      <td className="px-4 py-3.5">
        <StatusBadge status={status} />
      </td>

      {/* Actions */}
      <td className="px-4 py-3.5 pr-6">
        <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
          <button
            title="View"
            onClick={() => onSelect(project)}
            className="icon-btn text-slate-400 hover:text-brand-600"
          >
            <EyeIcon />
          </button>
          <button
            title="Edit"
            className="icon-btn text-slate-400 hover:text-amber-600"
          >
            <EditIcon />
          </button>
          <button
            title="Delete"
            onClick={() => onDelete(project.id)}
            className="icon-btn text-slate-400 hover:text-red-600"
          >
            <TrashIcon />
          </button>
        </div>
      </td>
    </tr>
  );
};

export default ProjectCard;