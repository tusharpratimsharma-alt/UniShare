import React from 'react';
import { 
  GraduationCap, 
  Upload, 
  Search, 
  User, 
  BookMarked, 
  Award, 
  Flame, 
  ArrowRight,
  FileCheck,
  TrendingUp,
  Layers,
  Sparkles
} from 'lucide-react';

export default function DashboardHero({ 
  onNavigate, 
  currentUser, 
  onOpenAuth, 
  totalResources,
  totalDownloads 
}) {
  return (
    <div style={{ marginBottom: '40px' }}>
      {/* Top Banner */}
      <div className="hero-banner dashboard-hero" style={{
        position: 'relative',
        borderRadius: '16px',
        background: '#111827',
        border: '1px solid rgba(148, 163, 184, 0.14)',
        padding: '40px 36px',
        overflow: 'hidden',
        boxShadow: 'none'
      }}>
        {/* Ambient background decoration */}
        <div style={{
          position: 'absolute',
          top: '-40%',
          right: '-10%',
          width: '400px',
          height: '400px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(99, 102, 241, 0.25) 0%, transparent 70%)',
          pointerEvents: 'none'
        }} />
        <div style={{
          position: 'absolute',
          bottom: '-30%',
          left: '20%',
          width: '350px',
          height: '350px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(6, 182, 212, 0.15) 0%, transparent 70%)',
          pointerEvents: 'none'
        }} />

        <div style={{ position: 'relative', zIndex: 1, maxWidth: '850px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 14px', borderRadius: 'var(--radius-full)', background: 'rgba(99, 102, 241, 0.18)', border: '1px solid rgba(99, 102, 241, 0.3)', marginBottom: '18px' }}>
            <Sparkles size={16} color="#a5b4fc" />
            <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#c7d2fe' }}>
              University Peer Academic Hub • 100% Student Verified
            </span>
          </div>

          <h1 style={{ fontSize: '2.8rem', lineHeight: 1.15, marginBottom: '16px', fontWeight: 800 }}>
            Share Knowledge. <span style={{ background: 'linear-gradient(135deg, #818cf8, #38bdf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Ace Your Exams.</span>
          </h1>

          <p style={{ fontSize: '1.15rem', color: '#94a3b8', marginBottom: '32px', maxWidth: '680px', lineHeight: 1.6 }}>
            The central study resource network built by students, for students. Find high-yield lecture notes, verified PYQ answers, syllabus outlines, and mock tests across all branches.
          </p>

          {/* Quick Metrics */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px', marginBottom: '36px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ padding: '8px', background: 'rgba(99, 102, 241, 0.2)', borderRadius: '10px', color: '#818cf8' }}>
                <BookMarked size={20} />
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '1.2rem', color: '#fff' }}>{totalResources}+</div>
                <div className="dashboard-stat-label" style={{ fontSize: '0.8rem', color: '#94a3b8' }}>Verified Study Sets</div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ padding: '8px', background: 'rgba(6, 182, 212, 0.2)', borderRadius: '10px', color: '#38bdf8' }}>
                <TrendingUp size={20} />
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '1.2rem', color: '#fff' }}>{totalDownloads}+</div>
                <div className="dashboard-stat-label" style={{ fontSize: '0.8rem', color: '#94a3b8' }}>Peer Downloads</div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ padding: '8px', background: 'rgba(16, 185, 129, 0.2)', borderRadius: '10px', color: '#34d399' }}>
                <FileCheck size={20} />
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '1.2rem', color: '#fff' }}>4.8 / 5.0</div>
                <div className="dashboard-stat-label" style={{ fontSize: '0.8rem', color: '#94a3b8' }}>Peer Quality Score</div>
              </div>
            </div>
          </div>
        </div>

        {/* DUAL-PATH DASHBOARD ACTIONS */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '20px',
          marginTop: '10px',
          position: 'relative',
          zIndex: 2
        }}>
          {/* Path 1: Browse Repository */}
          <div 
            onClick={() => onNavigate('browse')}
            className="glass-card dashboard-action-card"
            style={{
              padding: '28px',
              cursor: 'pointer',
              border: '1px solid rgba(56, 189, 248, 0.25)',
              background: 'linear-gradient(145deg, rgba(15, 23, 42, 0.85) 0%, rgba(14, 116, 144, 0.15) 100%)',
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            <div style={{
              width: '52px',
              height: '52px',
              borderRadius: '14px',
              background: 'linear-gradient(135deg, #0284c7, #06b6d4)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              marginBottom: '18px',
              boxShadow: '0 8px 16px rgba(6, 182, 212, 0.3)'
            }}>
              <Search size={26} />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
              <h3 className="dashboard-action-title" style={{ fontSize: '1.35rem' }}>Browse Repository</h3>
              <ArrowRight size={20} color="#38bdf8" />
            </div>

            <p className="dashboard-action-description" style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginBottom: '18px' }}>
              Explore semester-wise notes, curated PYQ question banks, exam blueprints, and video playlists filtered by your branch.
            </p>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#38bdf8', fontWeight: 600, fontSize: '0.88rem' }}>
              <span className="dashboard-action-link">Search {totalResources} academic files</span>
              <ArrowRight size={15} />
            </div>
          </div>

          {/* Path 2: Upload Resource */}
          <div 
            onClick={() => {
              if (!currentUser) {
                onOpenAuth();
              } else {
                onNavigate('upload');
              }
            }}
            className="glass-card dashboard-action-card"
            style={{
              padding: '28px',
              cursor: 'pointer',
              border: '1px solid rgba(99, 102, 241, 0.35)',
              background: 'linear-gradient(145deg, rgba(15, 23, 42, 0.85) 0%, rgba(99, 102, 241, 0.15) 100%)',
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            <div style={{
              width: '52px',
              height: '52px',
              borderRadius: '14px',
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              marginBottom: '18px',
              boxShadow: '0 8px 16px rgba(99, 102, 241, 0.3)'
            }}>
              <Upload size={26} />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
              <h3 className="dashboard-action-title" style={{ fontSize: '1.35rem' }}>Upload Study Resource</h3>
              <ArrowRight size={20} color="#818cf8" />
            </div>

            <p className="dashboard-action-description" style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginBottom: '18px' }}>
              Share your handwritten summaries, midsem/endsem solutions, or mock practice papers to earn campus reputation points.
            </p>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#818cf8', fontWeight: 600, fontSize: '0.88rem' }}>
              <span className="dashboard-action-link">Contribute a document</span>
              <ArrowRight size={15} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
