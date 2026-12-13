import React, { useState } from 'react';
import { 
  ShieldCheck, 
  AlertTriangle, 
  CheckCircle2, 
  Trash2, 
  Eye, 
  Star, 
  Award, 
  FileText, 
  Download, 
  User, 
  School, 
  TrendingUp, 
  Layers, 
  Search, 
  Check, 
  X,
  Lock,
  ArrowRight,
  Sparkles,
  RefreshCw
} from 'lucide-react';

export default function AdminDashboard({ 
  resources, 
  currentUser, 
  onDeleteResource, 
  onClearReport, 
  onToggleTopRanked, 
  onViewResource,
  onOpenAdminAuth,
  showToast
}) {
  const [activeTab, setActiveTab] = useState('moderation'); // 'moderation' | 'repository' | 'users' | 'analytics'
  const [searchFilter, setSearchFilter] = useState('');
  const [selectedDept, setSelectedDept] = useState('All');

  // Security Check: Only admins can view
  const isAdmin = currentUser && currentUser.role === 'admin';

  if (!isAdmin) {
    return (
      <div className="glass-panel animate-fade-in" style={{
        maxWidth: '680px',
        margin: '60px auto',
        padding: '48px 36px',
        textAlign: 'center',
        border: '1px solid rgba(239, 68, 68, 0.4)',
        boxShadow: '0 20px 50px rgba(239, 68, 68, 0.15)'
      }}>
        <div style={{
          width: '64px',
          height: '64px',
          borderRadius: '16px',
          background: 'rgba(239, 68, 68, 0.15)',
          border: '1px solid rgba(239, 68, 68, 0.4)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 20px',
          color: '#ef4444'
        }}>
          <Lock size={32} />
        </div>
        <h2 style={{ fontSize: '1.8rem', color: '#fff', marginBottom: '12px' }}>
          Administrator Access Required
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '28px', maxWidth: '480px', margin: '0 auto 28px' }}>
          The University Moderation & Repository Administration Console is restricted. You must log in with verified faculty or administrator credentials to view and manage this portal.
        </p>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '14px' }}>
          <button
            onClick={onOpenAdminAuth}
            className="btn btn-primary"
            style={{
              background: 'linear-gradient(135deg, #ef4444, #dc2626)',
              borderColor: '#ef4444',
              padding: '12px 24px',
              fontSize: '0.95rem',
              fontWeight: 700
            }}
          >
            <ShieldCheck size={18} /> Sign In as Administrator
          </button>
        </div>
      </div>
    );
  }

  // Admin stats
  const reportedResources = resources.filter(r => r.reported);
  const totalDownloads = resources.reduce((acc, curr) => acc + (curr.downloads || 0), 0);
  const topRankedCount = resources.filter(r => r.isTopRanked).length;

  // Filtered resources for repository tab
  const filteredResources = resources.filter(r => {
    const matchesSearch = r.title.toLowerCase().includes(searchFilter.toLowerCase()) ||
                          r.subject.toLowerCase().includes(searchFilter.toLowerCase()) ||
                          r.author.name.toLowerCase().includes(searchFilter.toLowerCase());
    const matchesDept = selectedDept === 'All' || r.department === selectedDept;
    return matchesSearch && matchesDept;
  });

  return (
    <div className="animate-fade-in admin-dashboard" style={{ paddingBottom: '60px' }}>
      {/* Top Admin Header Banner */}
      <div className="admin-dashboard-banner" style={{
        borderRadius: 'var(--radius-xl)',
        background: 'linear-gradient(135deg, rgba(30, 27, 75, 0.95) 0%, rgba(15, 23, 42, 0.98) 100%)',
        border: '1px solid rgba(239, 68, 68, 0.35)',
        padding: '36px',
        marginBottom: '32px',
        position: 'relative',
        overflow: 'hidden',
        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.6)'
      }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '20px' }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '4px 12px', borderRadius: 'var(--radius-full)', background: 'rgba(239, 68, 68, 0.18)', border: '1px solid rgba(239, 68, 68, 0.4)', marginBottom: '12px' }}>
              <ShieldCheck size={16} color="#f87171" />
              <span style={{ fontSize: '0.78rem', color: '#fca5a5', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                University Moderation Console • Active
              </span>
            </div>
            <h1 style={{ fontSize: '2rem', color: '#fff', marginBottom: '6px' }}>
              Academic Repository Administration
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
              Logged in as <strong style={{ color: '#fff' }}>{currentUser.name}</strong> ({currentUser.rollNo} • {currentUser.department})
            </p>
          </div>

          <div style={{ display: 'flex', gap: '12px' }}>
            <span className="admin-office-badge" style={{
              padding: '8px 16px',
              borderRadius: 'var(--radius-md)',
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              fontSize: '0.85rem',
              color: '#94a3b8',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}>
              <School size={16} color="#38bdf8" /> Dean of Academics Office
            </span>
          </div>
        </div>

        {/* KPI Summary Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '16px',
          marginTop: '28px'
        }}>
          <div className="glass-card admin-stat-card" style={{ padding: '18px', background: 'rgba(15, 23, 42, 0.6)' }}>
            <div className="admin-stat-label" style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Total Resources</div>
            <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#fff', marginTop: '4px' }}>
              {resources.length}
            </div>
            <div className="admin-stat-label" style={{ fontSize: '0.75rem', color: '#38bdf8', marginTop: '2px' }}>Across all semesters</div>
          </div>

          <div className="glass-card admin-stat-card" style={{ padding: '18px', background: 'rgba(15, 23, 42, 0.6)' }}>
            <div className="admin-stat-label" style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Reported Resources</div>
            <div style={{ fontSize: '1.6rem', fontWeight: 800, color: reportedResources.length > 0 ? '#ef4444' : '#10b981', marginTop: '4px' }}>
              {reportedResources.length}
            </div>
            <div className="admin-stat-label" style={{ fontSize: '0.75rem', color: reportedResources.length > 0 ? '#f87171' : '#34d399', marginTop: '2px' }}>
              {reportedResources.length > 0 ? 'Requires immediate action' : 'Zero violations pending'}
            </div>
          </div>

          <div className="glass-card admin-stat-card" style={{ padding: '18px', background: 'rgba(15, 23, 42, 0.6)' }}>
            <div className="admin-stat-label" style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Total Peer Downloads</div>
            <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#fff', marginTop: '4px' }}>
              {totalDownloads}
            </div>
            <div className="admin-stat-label" style={{ fontSize: '0.75rem', color: '#a78bfa', marginTop: '2px' }}>Campus-wide bandwidth</div>
          </div>

          <div className="glass-card admin-stat-card" style={{ padding: '18px', background: 'rgba(15, 23, 42, 0.6)' }}>
            <div className="admin-stat-label" style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Featured Materials</div>
            <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#f59e0b', marginTop: '4px' }}>
              {topRankedCount}
            </div>
            <div className="admin-stat-label" style={{ fontSize: '0.75rem', color: '#fbbf24', marginTop: '2px' }}>Branch topper notes</div>
          </div>
        </div>
      </div>

      {/* Admin Navigation Tabs */}
      <div style={{
        display: 'flex',
        gap: '10px',
        borderBottom: '1px solid var(--border-subtle)',
        paddingBottom: '14px',
        marginBottom: '28px',
        overflowX: 'auto'
      }}>
        <button
          onClick={() => setActiveTab('moderation')}
          className={`btn ${activeTab === 'moderation' ? 'btn-primary' : 'btn-ghost'}`}
          style={{
            position: 'relative',
            background: activeTab === 'moderation' ? '#ef4444' : 'transparent',
            borderColor: activeTab === 'moderation' ? '#ef4444' : 'transparent',
            padding: '8px 18px'
          }}
        >
          <AlertTriangle size={16} /> Moderation Queue
          {reportedResources.length > 0 && (
            <span style={{
              marginLeft: '8px',
              padding: '2px 7px',
              borderRadius: 'var(--radius-full)',
              background: '#fff',
              color: '#ef4444',
              fontSize: '0.72rem',
              fontWeight: 800
            }}>
              {reportedResources.length}
            </span>
          )}
        </button>

        <button
          onClick={() => setActiveTab('repository')}
          className={`btn ${activeTab === 'repository' ? 'btn-primary' : 'btn-ghost'}`}
          style={{ padding: '8px 18px' }}
        >
          <Layers size={16} /> Repository Catalog ({resources.length})
        </button>

        <button
          onClick={() => setActiveTab('users')}
          className={`btn ${activeTab === 'users' ? 'btn-primary' : 'btn-ghost'}`}
          style={{ padding: '8px 18px' }}
        >
          <User size={16} /> Verified Contributors
        </button>
      </div>

      {/* TAB 1: MODERATION QUEUE */}
      {activeTab === 'moderation' && (
        <div className="glass-panel" style={{ padding: '28px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
            <div>
              <h3 style={{ fontSize: '1.3rem', color: '#fff' }}>Flagged & Reported Materials</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                Items flagged by students for copyright, inaccuracy, corruption, or inappropriate content
              </p>
            </div>
            <span className="badge badge-pyq" style={{ background: 'rgba(239, 68, 68, 0.2)', color: '#f87171' }}>
              {reportedResources.length} Pending Actions
            </span>
          </div>

          {reportedResources.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--text-muted)' }}>
              <CheckCircle2 size={48} color="#10b981" style={{ margin: '0 auto 16px' }} />
              <h4 style={{ color: '#fff', fontSize: '1.2rem', marginBottom: '8px' }}>Repository Moderation Queue is Clear</h4>
              <p style={{ fontSize: '0.9rem', maxWidth: '420px', margin: '0 auto' }}>
                All academic materials in the repository currently meet university peer-review guidelines.
              </p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {reportedResources.map(res => (
                <div 
                  key={res.id} 
                  style={{
                    padding: '20px',
                    borderRadius: 'var(--radius-lg)',
                    background: 'rgba(239, 68, 68, 0.06)',
                    border: '1px solid rgba(239, 68, 68, 0.3)',
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '16px'
                  }}
                >
                  <div style={{ flex: '1 1 350px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                      <span className="badge" style={{ background: '#ef4444', color: '#fff', fontSize: '0.7rem' }}>
                        FLAGGED
                      </span>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                        {res.department} • {res.semester}
                      </span>
                    </div>
                    <h4 style={{ fontSize: '1.1rem', color: '#fff', marginBottom: '6px' }}>
                      {res.title}
                    </h4>
                    <p style={{ fontSize: '0.82rem', color: '#fca5a5', marginBottom: '8px' }}>
                      <strong>Report Reason: </strong>{res.reportReason || 'Student community flagged for content audit.'}
                    </p>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      Uploader: <strong>{res.author.name}</strong> ({res.author.rollNo}) | File: {res.fileName} ({res.fileSize})
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <button
                      onClick={() => onViewResource(res)}
                      className="btn btn-secondary"
                      style={{ fontSize: '0.82rem', padding: '8px 14px' }}
                      title="Inspect resource content online"
                    >
                      <Eye size={15} /> Inspect
                    </button>

                    <button
                      onClick={() => onClearReport(res.id)}
                      className="btn btn-secondary"
                      style={{
                        background: 'rgba(16, 185, 129, 0.15)',
                        borderColor: 'rgba(16, 185, 129, 0.4)',
                        color: '#34d399',
                        fontSize: '0.82rem',
                        padding: '8px 14px'
                      }}
                      title="Dismiss flag and clear from moderation queue"
                    >
                      <Check size={15} /> Approve Material
                    </button>

                    <button
                      onClick={() => onDeleteResource(res.id)}
                      className="btn btn-primary"
                      style={{
                        background: 'rgba(239, 68, 68, 0.85)',
                        borderColor: '#ef4444',
                        fontSize: '0.82rem',
                        padding: '8px 14px'
                      }}
                      title="Permanently remove from repository"
                    >
                      <Trash2 size={15} /> Delete Resource
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: REPOSITORY CATALOG */}
      {activeTab === 'repository' && (
        <div className="glass-panel" style={{ padding: '28px' }}>
          {/* Filter Bar */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flex: '1 1 300px' }}>
              <div style={{ position: 'relative', width: '100%' }}>
                <Search size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
                <input
                  type="text"
                  placeholder="Filter by title, subject, or student name..."
                  value={searchFilter}
                  onChange={(e) => setSearchFilter(e.target.value)}
                  className="input-field"
                  style={{ paddingLeft: '38px', fontSize: '0.85rem' }}
                />
              </div>
            </div>

            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              Showing {filteredResources.length} of {resources.length} resources
            </div>
          </div>

          {/* Resources Table */}
          <div style={{ overflowX: 'auto' }}>
            <table className="admin-resource-table" style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.85rem' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border-subtle)', color: 'var(--text-muted)' }}>
                  <th style={{ padding: '12px 16px' }}>Resource Title & Course</th>
                  <th style={{ padding: '12px 16px' }}>Type</th>
                  <th style={{ padding: '12px 16px' }}>Uploader</th>
                  <th style={{ padding: '12px 16px' }}>Rating</th>
                  <th style={{ padding: '12px 16px' }}>Downloads</th>
                  <th style={{ padding: '12px 16px' }}>Featured</th>
                  <th style={{ padding: '12px 16px', textAlign: 'right' }}>Admin Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredResources.map(res => (
                  <tr 
                    key={res.id} 
                    style={{ 
                      borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
                      transition: 'background 0.15s ease'
                    }}
                    onMouseEnter={e => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.02)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                  >
                    <td style={{ padding: '14px 16px', maxWidth: '300px' }}>
                      <div className="admin-resource-title" style={{ fontWeight: 600, color: '#fff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {res.title}
                      </div>
                      <div className="admin-resource-course" style={{ fontSize: '0.74rem', color: '#38bdf8', marginTop: '2px' }}>
                        {res.subject} • {res.department} ({res.semester})
                      </div>
                    </td>

                    <td style={{ padding: '14px 16px' }}>
                      <span className="badge badge-notes" style={{ fontSize: '0.72rem' }}>
                        {res.resourceType}
                      </span>
                    </td>

                    <td style={{ padding: '14px 16px' }}>
                      <div className="admin-resource-uploader" style={{ color: '#e2e8f0', fontWeight: 500 }}>{res.author.name}</div>
                      <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{res.author.rollNo}</div>
                    </td>

                    <td style={{ padding: '14px 16px' }}>
                      <span style={{ color: '#f59e0b', fontWeight: 600 }}>★ {res.rating.toFixed(1)}</span>
                    </td>

                    <td style={{ padding: '14px 16px', color: 'var(--text-secondary)' }}>
                      {res.downloads}
                    </td>

                    <td style={{ padding: '14px 16px' }}>
                      <button
                        onClick={() => onToggleTopRanked(res.id)}
                        style={{
                          background: res.isTopRanked ? 'rgba(245, 158, 11, 0.2)' : 'rgba(255, 255, 255, 0.05)',
                          border: res.isTopRanked ? '1px solid rgba(245, 158, 11, 0.5)' : '1px solid var(--border-subtle)',
                          color: res.isTopRanked ? '#f59e0b' : 'var(--text-muted)',
                          padding: '4px 10px',
                          borderRadius: 'var(--radius-full)',
                          fontSize: '0.74rem',
                          cursor: 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px'
                        }}
                      >
                        <Star size={12} fill={res.isTopRanked ? '#f59e0b' : 'transparent'} />
                        {res.isTopRanked ? 'Featured' : 'Standard'}
                      </button>
                    </td>

                    <td style={{ padding: '14px 16px', textAlign: 'right' }}>
                      <div style={{ display: 'inline-flex', gap: '8px' }}>
                        <button
                          onClick={() => onViewResource(res)}
                          className="btn btn-secondary"
                          style={{ padding: '6px 10px', fontSize: '0.76rem' }}
                          title="View online"
                        >
                          <Eye size={13} />
                        </button>
                        <button
                          onClick={() => onDeleteResource(res.id)}
                          className="btn btn-ghost"
                          style={{ padding: '6px 10px', color: '#ef4444', fontSize: '0.76rem' }}
                          title="Delete material"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: VERIFIED CONTRIBUTORS */}
      {activeTab === 'users' && (
        <div className="glass-panel" style={{ padding: '28px' }}>
          <div style={{ marginBottom: '20px' }}>
            <h3 style={{ fontSize: '1.3rem', color: '#fff' }}>Student Peer Contributors</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
              University verified students sharing notes, question banks, and solutions
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '16px' }}>
            {[
              { name: "Aarav Sharma", rollNo: "CS21B042", dept: "Computer Science", sem: "Semester 5", uploads: 6, rep: 185 },
              { name: "Priya Nair", rollNo: "EC23B018", dept: "Electronics & Communication", sem: "Semester 3", uploads: 4, rep: 140 },
              { name: "Rohan Kulkarni", rollNo: "ME22B009", dept: "Mechanical Engineering", sem: "Semester 5", uploads: 3, rep: 95 },
              { name: "Ananya Iyer", rollNo: "IT21B055", dept: "Information Technology", sem: "Semester 7", uploads: 5, rep: 160 }
            ].map((u, i) => (
              <div 
                key={i} 
                style={{
                  padding: '20px',
                  borderRadius: 'var(--radius-lg)',
                  background: 'rgba(15, 23, 42, 0.7)',
                  border: '1px solid var(--border-subtle)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #6366f1, #38bdf8)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '15px',
                    fontWeight: 700,
                    color: '#fff'
                  }}>
                    {u.name.charAt(0)}
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, color: '#fff', fontSize: '0.95rem' }}>{u.name}</div>
                    <div style={{ fontSize: '0.74rem', color: '#94a3b8' }}>{u.rollNo} • {u.dept}</div>
                    <div style={{ fontSize: '0.72rem', color: '#34d399', marginTop: '2px' }}>
                      {u.uploads} materials shared • {u.rep} rep
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => showToast(`Awarded +50 Reputation Merit Badge to ${u.name}!`, 'success')}
                  className="btn btn-secondary"
                  style={{ fontSize: '0.75rem', padding: '6px 12px' }}
                >
                  <Award size={13} color="#f59e0b" /> Reward
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
