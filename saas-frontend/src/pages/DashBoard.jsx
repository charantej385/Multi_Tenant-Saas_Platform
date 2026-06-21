import React, { useEffect, useState } from 'react';
import API from '../api/axios';
import ProjectCard, { SkeletonRows, EmptyState } from '../components/ProjectCard.jsx';
import ProjectDetailPanel from '../components/ProjectDetailPanel.jsx';
import { useAuth } from '../context/AuthContext';

// ─── Plus Icon ────────────────────────────────────────────────────────────────
const PlusIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

const RefreshIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <polyline points="23 4 23 10 17 10" /><polyline points="1 20 1 14 7 14" />
    <path d="M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15" />
  </svg>
);

// ─── Create Project Modal ─────────────────────────────────────────────────────
const CreateProjectModal = ({ onClose, onCreate }) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    setLoading(true);
    setError('');
    try {
      await onCreate(name.trim(), description.trim() || 'New Project');
      onClose();
    } catch (err) {
      setError(err.message || 'Failed to create project');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onClose} />
      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-panel w-full max-w-md mx-4 p-6 animate-fade-in">
        <h3 className="text-base font-bold text-slate-900 mb-1">New Project</h3>
        <p className="text-sm text-slate-500 mb-5">Create a new project in your workspace</p>

        {error && (
          <div className="mb-4 px-3 py-2.5 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">Project Name *</label>
            <input
              autoFocus
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Alpha Platform v2"
              className="w-full border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm text-slate-800
                         focus:outline-none focus:ring-2 focus:ring-brand-500/40 focus:border-brand-400
                         placeholder-slate-400 transition-all duration-200"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Optional project description..."
              rows={3}
              className="w-full border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm text-slate-800
                         focus:outline-none focus:ring-2 focus:ring-brand-500/40 focus:border-brand-400
                         placeholder-slate-400 transition-all duration-200 resize-none"
            />
          </div>
          <div className="flex gap-3 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 border border-slate-200 text-slate-600 font-semibold py-2.5 rounded-lg
                         hover:bg-slate-50 transition-all duration-150 text-sm"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading || !name.trim()}
              className="flex-1 bg-brand-600 hover:bg-brand-700 text-white font-semibold py-2.5 rounded-lg
                         transition-all duration-200 text-sm shadow-md shadow-brand-600/30
                         disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Creating...' : 'Create Project'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// ─── Error Banner ─────────────────────────────────────────────────────────────
const ErrorBanner = ({ message, onRetry }) => (
  <div className="mx-6 mt-6 flex items-center justify-between px-4 py-3 bg-red-50 border border-red-200 rounded-lg">
    <div className="flex items-center gap-2.5">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2" strokeLinecap="round">
        <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
      </svg>
      <span className="text-sm text-red-700 font-medium">{message}</span>
    </div>
    <button
      onClick={onRetry}
      className="flex items-center gap-1.5 text-sm text-red-600 hover:text-red-800 font-semibold transition-colors"
    >
      <RefreshIcon /> Retry
    </button>
  </div>
);

// ─── Dashboard ────────────────────────────────────────────────────────────────
const Dashboard = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const { user } = useAuth();

  // ── Fetch ──
  const fetchProjects = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await API.get('/projects');
      const data = response.data || [];
      setProjects(data);
      // Auto-select first project for detail panel
      if (data.length > 0 && !selectedProject) {
        setSelectedProject(data[0]);
      }
    } catch (err) {
      if (err.response?.status === 401) {
        setError('Your session has expired. Please log in again.');
      } else if (err.response?.status === 403) {
        setError('You do not have permission to view projects.');
      } else {
        setError('Failed to load projects. Please try again.');
      }
      console.error('Error fetching projects:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ── Delete ──
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this project?')) return;
    try {
      await API.delete(`/projects/${id}`);
      const updated = projects.filter((p) => p.id !== id);
      setProjects(updated);
      if (selectedProject?.id === id) {
        setSelectedProject(updated[0] || null);
      }
    } catch (err) {
      if (err.response?.status === 404) {
        alert('Project not found or access denied.');
        fetchProjects();
      } else if (err.response?.status === 401) {
        alert('Your session has expired. Please log in again.');
      } else {
        alert('Delete failed: ' + (err.response?.data?.error || 'Server error'));
      }
    }
  };

  // ── Create ──
  const handleCreateProject = async (name, description) => {
    const response = await API.post('/projects', { name, description });
    const newProject = response.data;
    setProjects((prev) => [newProject, ...prev]);
    setSelectedProject(newProject);
  };

  // ── Stats Summary ──
  const totalCount = projects.length;
  const inProgressCount = projects.filter((p) => (p.status || 'In Progress') === 'In Progress').length;
  const completedCount = projects.filter((p) => p.status === 'Completed').length;

  return (
    <>
      {/* ── Create Modal ── */}
      {showModal && (
        <CreateProjectModal
          onClose={() => setShowModal(false)}
          onCreate={handleCreateProject}
        />
      )}

      <div className="p-6 h-full">
        {/* ── Page Header ── */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">Projects Overview</h1>
            {user?.username && (
              <p className="text-sm text-slate-500 mt-0.5">
                Welcome back, <span className="font-semibold text-slate-700">{user.username}</span>
              </p>
            )}
          </div>

          <button
            onClick={() => setShowModal(true)}
            className="inline-flex items-center gap-2 bg-brand-600 hover:bg-brand-700 text-white
                       text-sm font-semibold px-4 py-2.5 rounded-lg transition-all duration-200
                       shadow-md shadow-brand-600/30 hover:shadow-lg hover:shadow-brand-600/40
                       transform hover:scale-[1.01] active:scale-[0.99]"
          >
            <PlusIcon />
            New Project
          </button>
        </div>

        {/* ── Quick Stats Row ── */}
        {!loading && !error && (
          <div className="grid grid-cols-3 gap-4 mb-6">
            {[
              { label: 'Total Projects', value: totalCount, color: 'text-slate-900', bg: 'bg-white' },
              { label: 'In Progress', value: inProgressCount, color: 'text-blue-700', bg: 'bg-blue-50' },
              { label: 'Completed', value: completedCount, color: 'text-emerald-700', bg: 'bg-emerald-50' },
            ].map(({ label, value, color, bg }) => (
              <div key={label} className={`${bg} rounded-xl border border-slate-200 px-5 py-4 shadow-card`}>
                <p className={`text-2xl font-bold ${color}`}>{value}</p>
                <p className="text-xs text-slate-500 mt-0.5 font-medium">{label}</p>
              </div>
            ))}
          </div>
        )}

        {/* ── Error ── */}
        {error && !loading && <ErrorBanner message={error} onRetry={fetchProjects} />}

        {/* ── Master-Detail Layout ── */}
        <div className={`flex gap-5 ${error ? 'mt-4' : ''}`}>
          {/* ── MASTER: Table Panel ── */}
          <div className="flex-1 card overflow-hidden min-w-0">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
              <h2 className="text-sm font-bold text-slate-700">Master</h2>
              <button
                onClick={fetchProjects}
                className="icon-btn text-slate-400 hover:text-slate-700"
                title="Refresh"
              >
                <RefreshIcon />
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Project Name</th>
                    <th>Client</th>
                    <th>Deadline</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <SkeletonRows count={5} />
                  ) : projects.length === 0 ? (
                    <EmptyState onCreateProject={() => setShowModal(true)} />
                  ) : (
                    projects.map((project) => (
                      <ProjectCard
                        key={project.id}
                        project={project}
                        onDelete={handleDelete}
                        onSelect={setSelectedProject}
                        isSelected={selectedProject?.id === project.id}
                      />
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Table Footer */}
            {!loading && projects.length > 0 && (
              <div className="px-6 py-3 border-t border-slate-100 flex items-center justify-between">
                <p className="text-xs text-slate-400">
                  Showing <span className="font-semibold text-slate-600">{projects.length}</span> project{projects.length !== 1 ? 's' : ''}
                </p>
                <div className="flex items-center gap-1.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-400 animate-pulse" />
                  <span className="text-[10px] text-slate-400 font-medium">Live</span>
                </div>
              </div>
            )}
          </div>

          {/* ── DETAIL: Side Panel ── */}
          <div className="w-72 card overflow-hidden flex-shrink-0">
            <div className="border-b border-slate-100 px-5 py-4">
              <h2 className="text-sm font-bold text-slate-700">Detail</h2>
            </div>
            <div className="flex-1 overflow-y-auto" style={{ maxHeight: 'calc(100vh - 280px)' }}>
              <ProjectDetailPanel
                project={selectedProject}
                onClose={() => setSelectedProject(null)}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
