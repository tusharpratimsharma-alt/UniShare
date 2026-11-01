import React from 'react';
import { 
  Filter, 
  RotateCcw, 
  BookOpen, 
  Layers, 
  Calendar, 
  Tag, 
  Search,
  CheckCircle2
} from 'lucide-react';
import { DEPARTMENTS, SEMESTERS, RESOURCE_TYPES } from '../mockData';

export default function FilterSidebar({ 
  filters, 
  onFilterChange, 
  onResetFilters,
  totalResults
}) {
  return (
    <div className="glass-panel" style={{ padding: '24px', height: 'fit-content' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px', paddingBottom: '12px', borderBottom: '1px solid var(--border-subtle)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Filter size={18} color="#818cf8" />
          <h3 style={{ fontSize: '1.15rem' }}>Refine Repository</h3>
        </div>

        <button 
          onClick={onResetFilters}
          className="btn-ghost"
          style={{ 
            fontSize: '0.8rem', 
            padding: '4px 8px', 
            border: 'none', 
            background: 'none', 
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            color: 'var(--text-muted)'
          }}
          title="Reset all filters"
        >
          <RotateCcw size={13} /> Reset
        </button>
      </div>

      {/* Department Filter */}
      <div className="form-group">
        <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <BookOpen size={14} color="#38bdf8" /> Department
        </label>
        <select 
          className="form-control"
          value={filters.department}
          onChange={(e) => onFilterChange('department', e.target.value)}
        >
          <option value="All">All Departments ({DEPARTMENTS.length})</option>
          {DEPARTMENTS.map(dept => (
            <option key={dept} value={dept}>{dept}</option>
          ))}
        </select>
      </div>

      {/* Semester Filter */}
      <div className="form-group">
        <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Layers size={14} color="#a5b4fc" /> Semester
        </label>
        <select 
          className="form-control"
          value={filters.semester}
          onChange={(e) => onFilterChange('semester', e.target.value)}
        >
          <option value="All">All Semesters (1 to 8)</option>
          {SEMESTERS.map(sem => (
            <option key={sem} value={sem}>{sem}</option>
          ))}
        </select>
      </div>

      {/* Resource Type Filter */}
      <div className="form-group">
        <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Tag size={14} color="#34d399" /> Resource Type
        </label>
        <select 
          className="form-control"
          value={filters.resourceType}
          onChange={(e) => onFilterChange('resourceType', e.target.value)}
        >
          <option value="All">All Resource Categories</option>
          {RESOURCE_TYPES.map(type => (
            <option key={type} value={type}>{type}</option>
          ))}
        </select>
      </div>

      {/* Subject Filter (Dynamic Search or Input) */}
      <div className="form-group">
        <label className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Search size={14} color="#f59e0b" /> Subject Keyword
        </label>
        <input 
          type="text" 
          className="form-control"
          placeholder="e.g. Operating Systems, Math..."
          value={filters.subject}
          onChange={(e) => onFilterChange('subject', e.target.value)}
        />
      </div>

      {/* Sort Option */}
      <div className="form-group" style={{ marginTop: '16px', paddingTop: '16px', borderTop: '1px solid var(--border-subtle)' }}>
        <label className="form-label">Sort Priority</label>
        <select 
          className="form-control"
          value={filters.sortBy}
          onChange={(e) => onFilterChange('sortBy', e.target.value)}
        >
          <option value="topRanked">Most Useful (Highest Rating & Downloads)</option>
          <option value="downloads">Most Downloaded</option>
          <option value="rating">Highest Rated</option>
          <option value="recent">Latest Uploads</option>
        </select>
      </div>

      {/* Active Results Counter */}
      <div style={{
        marginTop: '20px',
        padding: '12px',
        background: 'rgba(99, 102, 241, 0.08)',
        borderRadius: 'var(--radius-md)',
        border: '1px solid rgba(99, 102, 241, 0.2)',
        fontSize: '0.85rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <span style={{ color: 'var(--text-secondary)' }}>Matching Documents:</span>
        <span style={{ fontWeight: 700, color: '#818cf8', fontSize: '1rem' }}>{totalResults}</span>
      </div>
    </div>
  );
}
