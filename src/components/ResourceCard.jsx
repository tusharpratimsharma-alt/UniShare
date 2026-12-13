import React, { useState } from 'react';
import { 
  Star, 
  MessageSquare, 
  Download, 
  Flag, 
  Calendar, 
  User, 
  FileText, 
  ExternalLink, 
  Eye, 
  ShieldAlert,
  ThumbsUp,
  Award,
  Send,
  Trash2
} from 'lucide-react';

export default function ResourceCard({ 
  resource, 
  currentUser, 
  onRate, 
  onReport, 
  onDownload, 
  onView,
  onDelete,
  isTopRanked 
}) {
  const [showRatingModal, setShowRatingModal] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [ratingVal, setRatingVal] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [commentText, setCommentText] = useState('');
  const [reportReason, setReportReason] = useState('');
  const [showReportModal, setShowReportModal] = useState(false);

  const getBadgeClass = (type) => {
    switch (type) {
      case 'Notes': return 'badge-notes';
      case 'Previous Year Question Papers (PYQs)': return 'badge-pyq';
      case 'Syllabus': return 'badge-syllabus';
      case 'Mock Tests': return 'badge-mock';
      case 'Video Links': return 'badge-video';
      default: return 'badge-notes';
    }
  };

  const handleRatingSubmit = (e) => {
    e.preventDefault();
    onRate(resource.id, ratingVal, commentText);
    setShowRatingModal(false);
    setCommentText('');
  };

  const handleReportSubmit = (e) => {
    e.preventDefault();
    if (!reportReason) {
      alert('Please select a reason for reporting');
      return;
    }
    onReport(resource.id, reportReason);
    setShowReportModal(false);
    setReportReason('');
  };

  return (
    <div 
      className="glass-card resource-card"
      style={{
        padding: '24px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        position: 'relative',
        border: isTopRanked 
          ? '1px solid rgba(245, 158, 11, 0.45)' 
          : '1px solid var(--border-subtle)',
        background: isTopRanked 
          ? 'linear-gradient(160deg, rgba(30, 41, 59, 0.8) 0%, rgba(245, 158, 11, 0.05) 100%)'
          : 'var(--bg-card)'
      }}
    >
      {/* Top Ranked Ribbon */}
      {isTopRanked && (
        <div style={{
          position: 'absolute',
          top: '-11px',
          right: '18px',
          background: 'linear-gradient(135deg, #f59e0b, #d97706)',
          color: '#000',
          fontSize: '0.72rem',
          fontWeight: 800,
          padding: '3px 10px',
          borderRadius: 'var(--radius-full)',
          boxShadow: '0 2px 10px rgba(245, 158, 11, 0.4)',
          display: 'flex',
          alignItems: 'center',
          gap: '4px',
          textTransform: 'uppercase',
          letterSpacing: '0.04em'
        }}>
          <Award size={13} /> Highly Rated Resource
        </div>
      )}

      {/* Main Card Content */}
      <div>
        {/* Meta badges row */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center', marginBottom: '12px' }}>
          <span className={`badge ${getBadgeClass(resource.resourceType)}`}>
            {resource.resourceType}
          </span>
          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            • {resource.department}
          </span>
          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            • {resource.semester}
          </span>
        </div>

        {/* Title */}
        <h3 style={{ 
          fontSize: '1.25rem', 
          lineHeight: 1.35, 
          marginBottom: '8px',
          color: '#ffffff',
          cursor: 'pointer'
        }}
        onClick={() => onView(resource)}
        >
          {resource.title}
        </h3>

        {/* Subject and Academic Year */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px', fontSize: '0.85rem' }}>
          <span style={{ fontWeight: 600, color: '#38bdf8' }}>{resource.subject}</span>
          <span style={{ color: 'var(--text-muted)' }}>|</span>
          <span style={{ color: 'var(--text-secondary)' }}>Session {resource.academicYear}</span>
        </div>

        {/* Description */}
        <p style={{
          fontSize: '0.88rem',
          color: 'var(--text-secondary)',
          lineHeight: 1.5,
          marginBottom: resource.imageUrl ? '12px' : '16px',
          display: '-webkit-box',
          WebkitLineClamp: resource.imageUrl ? 2 : 3,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden'
        }}>
          {resource.description}
        </p>

        {/* Image Thumbnail Preview — only for image uploads */}
        {resource.imageUrl && (
          <div
            onClick={() => onView(resource)}
            style={{
              marginBottom: '14px',
              borderRadius: 'var(--radius-md)',
              overflow: 'hidden',
              border: '1px solid rgba(99, 102, 241, 0.3)',
              cursor: 'pointer',
              position: 'relative',
              maxHeight: '160px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: '#07090f'
            }}
            title="Click to view full image"
          >
            <img
              src={resource.imageUrl}
              alt={resource.title}
              style={{
                maxWidth: '100%',
                maxHeight: '160px',
                objectFit: 'contain',
                display: 'block'
              }}
              onError={(e) => { e.target.parentElement.style.display = 'none'; }}
            />
            {/* Overlay hint */}
            <div style={{
              position: 'absolute',
              inset: 0,
              background: 'rgba(0,0,0,0)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'background 0.2s ease'
            }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(0,0,0,0.35)'}
              onMouseLeave={e => e.currentTarget.style.background = 'rgba(0,0,0,0)'}
            >
              <span style={{
                color: '#fff',
                fontSize: '0.78rem',
                fontWeight: 600,
                padding: '5px 12px',
                background: 'rgba(99,102,241,0.8)',
                borderRadius: '20px',
                opacity: 0,
                transition: 'opacity 0.2s ease',
                pointerEvents: 'none'
              }}
                className="img-zoom-hint"
              >
                🔍 View Full Image
              </span>
            </div>
          </div>
        )}

        {/* PDF Document Preview Card — only for PDF uploads */}
        {resource.pdfUrl && (
          <div
            className="pdf-preview-card"
            onClick={() => onView(resource)}
            style={{
              marginBottom: '14px',
              padding: '12px 14px',
              borderRadius: 'var(--radius-md)',
              background: 'linear-gradient(135deg, rgba(239, 68, 68, 0.12), rgba(15, 23, 42, 0.6))',
              border: '1px solid rgba(239, 68, 68, 0.3)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '10px',
              transition: 'all 0.2s ease'
            }}
            title="Click to view full PDF online"
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
              <div className="pdf-preview-icon" style={{
                width: '36px',
                height: '36px',
                borderRadius: '8px',
                background: 'rgba(239, 68, 68, 0.2)',
                border: '1px solid rgba(239, 68, 68, 0.4)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ef4444',
                fontWeight: 800,
                fontSize: '0.75rem',
                flexShrink: 0
              }}>
                PDF
              </div>
              <div style={{ minWidth: 0 }}>
                <div className="pdf-preview-filename" style={{ fontSize: '0.85rem', fontWeight: 600, color: '#f87171', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {resource.fileName}
                </div>
                <div className="pdf-preview-meta" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  Interactive PDF Document • {resource.fileSize}
                </div>
              </div>
            </div>
            <span className="pdf-preview-action" style={{
              fontSize: '0.75rem',
              fontWeight: 600,
              padding: '4px 10px',
              background: 'rgba(239, 68, 68, 0.2)',
              color: '#fca5a5',
              borderRadius: '12px',
              whiteSpace: 'nowrap',
              display: 'flex',
              alignItems: 'center',
              gap: '4px'
            }}>
              <Eye size={12} /> View PDF
            </span>
          </div>
        )}

        {/* Tags */}
        {resource.tags && resource.tags.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '16px' }}>
            {resource.tags.map((tag, idx) => (
              <span 
                key={idx} 
                style={{
                  fontSize: '0.75rem',
                  padding: '2px 8px',
                  borderRadius: '6px',
                  background: 'rgba(255, 255, 255, 0.05)',
                  color: '#cbd5e1',
                  border: '1px solid rgba(255, 255, 255, 0.08)'
                }}
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Footer Info & Interactive Actions */}
      <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '16px', marginTop: '12px' }}>
        {/* Author & Stats Row */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px', fontSize: '0.82rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)' }}>
            <User size={14} color="#818cf8" />
            <span>{resource.author.name} <span style={{ color: 'var(--text-muted)' }}>({resource.author.rollNo})</span></span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--text-muted)' }}>
            <Calendar size={13} />
            <span>{resource.uploadDate}</span>
          </div>
        </div>

        {/* Rating and Downloads Count */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
          {/* Star rating clickable trigger */}
          <div 
            onClick={() => setShowRatingModal(true)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              cursor: 'pointer',
              padding: '4px 8px',
              borderRadius: '6px',
              background: 'rgba(245, 158, 11, 0.1)',
              border: '1px solid rgba(245, 158, 11, 0.25)'
            }}
            title="Click to rate this resource"
          >
            <Star size={15} fill="#f59e0b" color="#f59e0b" />
            <span style={{ fontWeight: 700, color: '#fcd34d', fontSize: '0.9rem' }}>
              {resource.rating.toFixed(1)}
            </span>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>
              ({resource.ratingCount || resource.ratings?.length || 0})
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Download size={14} color="#38bdf8" /> {resource.downloads} downloads
            </span>
            <button 
              onClick={() => setShowComments(!showComments)}
              className="btn-ghost"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                border: 'none',
                background: 'none',
                color: 'var(--text-secondary)',
                cursor: 'pointer',
                fontSize: '0.82rem'
              }}
            >
              <MessageSquare size={14} /> {resource.ratings?.length || 0}
            </button>
          </div>
        </div>

        {/* Action Buttons: View Online, Download, Rate, Report */}
        <div style={{ display: 'flex', gap: '8px' }}>
          <button 
            onClick={() => onView(resource)}
            className="btn btn-primary"
            style={{ flex: 1, padding: '8px 12px', fontSize: '0.85rem' }}
            title="Read online without downloading"
          >
            <Eye size={15} /> View Online
          </button>

          <button 
            onClick={() => onDownload(resource)}
            className="btn btn-secondary"
            style={{ padding: '8px 12px', fontSize: '0.85rem' }}
            title="Download study document"
          >
            <Download size={15} /> Download
          </button>

          <button 
            onClick={() => setShowRatingModal(true)}
            className="btn btn-secondary"
            style={{ padding: '8px 10px' }}
            title="Rate & Review"
          >
            <Star size={15} color="#f59e0b" />
          </button>

          <button 
            onClick={() => setShowReportModal(true)}
            className="btn btn-ghost"
            style={{ padding: '8px 10px', color: '#f87171' }}
            title="Report inappropriate or inaccurate content"
          >
            <Flag size={15} />
          </button>

          {currentUser?.role === 'admin' && (
            <button
              onClick={() => onDelete(resource.id)}
              className="btn btn-ghost"
              style={{ padding: '8px 10px', color: '#ef4444' }}
              title="Delete this resource (administrator only)"
              aria-label={`Delete ${resource.title}`}
            >
              <Trash2 size={15} />
            </button>
          )}
        </div>

        {/* Inline Student Reviews accordion */}
        {showComments && (
          <div style={{
            marginTop: '16px',
            paddingTop: '12px',
            borderTop: '1px dashed var(--border-subtle)',
            fontSize: '0.82rem'
          }}>
            <div style={{ fontWeight: 600, color: 'var(--text-main)', marginBottom: '8px', display: 'flex', justifyContent: 'space-between' }}>
              <span>Classmate Feedback ({resource.ratings?.length || 0})</span>
              <span 
                onClick={() => setShowRatingModal(true)}
                style={{ color: 'var(--primary)', cursor: 'pointer', textDecoration: 'underline' }}
              >
                + Add your review
              </span>
            </div>

            {resource.ratings && resource.ratings.length > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {resource.ratings.map((rev) => (
                  <div 
                    key={rev.id} 
                    style={{
                      background: 'rgba(15, 23, 42, 0.6)',
                      padding: '8px 12px',
                      borderRadius: '8px',
                      border: '1px solid rgba(255, 255, 255, 0.05)'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2px' }}>
                      <span style={{ fontWeight: 600, color: '#e2e8f0' }}>{rev.userName} ({rev.rollNo})</span>
                      <span style={{ color: '#f59e0b' }}>{'★'.repeat(rev.rating)}</span>
                    </div>
                    <p style={{ color: 'var(--text-secondary)', margin: 0 }}>{rev.comment}</p>
                    <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{rev.date}</span>
                  </div>
                ))}
              </div>
            ) : (
              <div style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>
                No feedback yet. Be the first to review!
              </div>
            )}
          </div>
        )}
      </div>

      {/* RATING & REVIEW MODAL */}
      {showRatingModal && (
        <div style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'rgba(5, 8, 16, 0.85)',
          backdropFilter: 'blur(8px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1100,
          padding: '20px'
        }}>
          <div className="glass-panel" style={{ maxWidth: '440px', width: '100%', padding: '24px' }}>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '6px' }}>Rate & Review Material</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
              How helpful is "{resource.title}" for university exams?
            </p>

            <form onSubmit={handleRatingSubmit}>
              {/* Star selector */}
              <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', margin: '20px 0' }}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    onClick={() => setRatingVal(star)}
                    style={{
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      transform: (hoverRating || ratingVal) >= star ? 'scale(1.2)' : 'scale(1)',
                      transition: 'all 0.15s ease'
                    }}
                  >
                    <Star 
                      size={28} 
                      fill={(hoverRating || ratingVal) >= star ? '#f59e0b' : 'none'} 
                      color={(hoverRating || ratingVal) >= star ? '#f59e0b' : '#64748b'} 
                    />
                  </button>
                ))}
              </div>
              <div style={{ textAlign: 'center', fontSize: '0.85rem', color: '#fcd34d', marginBottom: '16px', fontWeight: 600 }}>
                {ratingVal === 5 ? 'Excellent & Exam Essential ⭐⭐⭐⭐⭐' : 
                 ratingVal === 4 ? 'Very Helpful & Clear ⭐⭐⭐⭐' : 
                 ratingVal === 3 ? 'Average / Standard Notes ⭐⭐⭐' : 
                 ratingVal === 2 ? 'Incomplete or Low Quality ⭐⭐' : 'Inaccurate / Hard to read ⭐'}
              </div>

              <div className="form-group">
                <label className="form-label">Feedback for classmates</label>
                <textarea 
                  className="form-control"
                  rows="3"
                  placeholder="Share what worked best: solved problems, neat handwriting, accurate syllabus mapping..."
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  required
                />
              </div>

              <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '20px' }}>
                <button 
                  type="button" 
                  onClick={() => setShowRatingModal(false)}
                  className="btn btn-secondary"
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Submit Rating
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* REPORT MODAL */}
      {showReportModal && (
        <div style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'rgba(5, 8, 16, 0.85)',
          backdropFilter: 'blur(8px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1100,
          padding: '20px'
        }}>
          <div className="glass-panel" style={{ maxWidth: '440px', width: '100%', padding: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#ef4444', marginBottom: '10px' }}>
              <ShieldAlert size={24} />
              <h3 style={{ fontSize: '1.25rem' }}>Report Study Resource</h3>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
              Flagging this file alerts university student moderators to review and remove inaccurate, corrupted, or copyright-infringing content.
            </p>

            <form onSubmit={handleReportSubmit}>
              <div className="form-group">
                <label className="form-label">Reason for Flagging *</label>
                <select 
                  className="form-control"
                  value={reportReason}
                  onChange={(e) => setReportReason(e.target.value)}
                  required
                >
                  <option value="">Select an issue...</option>
                  <option value="Inaccurate syllabus or misleading questions">Inaccurate syllabus or misleading questions</option>
                  <option value="Corrupted or unreadable PDF / blurry scan">Corrupted or unreadable PDF / blurry scan</option>
                  <option value="Duplicate or plagiarized upload">Duplicate or plagiarized upload</option>
                  <option value="Wrong department / semester tagged">Wrong department / semester tagged</option>
                  <option value="Inappropriate / unrelated content">Inappropriate / unrelated content</option>
                </select>
              </div>

              <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '20px' }}>
                <button 
                  type="button" 
                  onClick={() => setShowReportModal(false)}
                  className="btn btn-secondary"
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-danger">
                  Submit Report
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
