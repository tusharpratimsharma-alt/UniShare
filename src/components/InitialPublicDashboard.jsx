import React, { useState } from 'react';
import { 
  GraduationCap, 
  Upload, 
  Search, 
  BookOpen, 
  Award, 
  Flame, 
  ArrowRight, 
  ShieldCheck, 
  CheckCircle2, 
  Sparkles, 
  FileText, 
  Download, 
  Lock, 
  Layers, 
  Users, 
  School, 
  Star, 
  Eye, 
  Video, 
  HelpCircle,
  TrendingUp,
  FileCheck,
  Check,
  ExternalLink
} from 'lucide-react';
import { DEPARTMENTS, RESOURCE_TYPES } from '../mockData';

export default function InitialPublicDashboard({ 
  resources, 
  onOpenAuth, 
  onExploreCatalog,
  onViewSampleResource 
}) {
  const [activeTab, setActiveTab] = useState('All');
  const [selectedDeptFilter, setSelectedDeptFilter] = useState('All');

  const resourceCategories = [
    { label: 'All Resources', value: 'All' },
    { label: 'PYQs', value: 'Previous Year Question Papers (PYQs)' },
    { label: 'Notes', value: 'Notes' },
    { label: 'Video Lectures', value: 'Video Links' },
    { label: 'Syllabus', value: 'Syllabus' },
    { label: 'Mock Tests', value: 'Mock Tests' }
  ];

  const showcaseResources = resources
    .filter(res => activeTab === 'All' || res.resourceType === activeTab)
    .filter(res => selectedDeptFilter === 'All' || res.department === selectedDeptFilter)
    .slice(0, 4);

  return (
    <div className="animate-fade-in" style={{ paddingBottom: '60px' }}>
      
      {/* 1. HERO SECTION */}
      <section className="hero-banner" style={{
        position: 'relative',
        borderRadius: 'var(--radius-xl)',
        background: 'linear-gradient(135deg, rgba(30, 27, 75, 0.95) 0%, rgba(15, 23, 42, 0.98) 100%)',
        border: '1px solid rgba(99, 102, 241, 0.3)',
        padding: '56px 40px',
        overflow: 'hidden',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.7)',
        marginBottom: '48px'
      }}>
        {/* Ambient Glows */}
        <div style={{
          position: 'absolute',
          top: '-20%',
          right: '-5%',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(99, 102, 241, 0.22) 0%, transparent 70%)',
          pointerEvents: 'none'
        }} />
        <div style={{
          position: 'absolute',
          bottom: '-25%',
          left: '10%',
          width: '450px',
          height: '450px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(6, 182, 212, 0.16) 0%, transparent 70%)',
          pointerEvents: 'none'
        }} />

        <div style={{ position: 'relative', zIndex: 2, maxWidth: '860px' }}>
          {/* Badge */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '6px 14px',
            borderRadius: 'var(--radius-full)',
            background: 'rgba(99, 102, 241, 0.18)',
            border: '1px solid rgba(99, 102, 241, 0.35)',
            marginBottom: '20px'
          }}>
            <Sparkles size={16} color="#818cf8" />
            <span style={{ fontSize: '0.82rem', color: '#c7d2fe', fontWeight: 600, letterSpacing: '0.02em' }}>
              University Peer Academic Repository • Verified Campus Study Network
            </span>
          </div>

          {/* Main Title */}
          <h1 style={{
            fontSize: 'clamp(2.2rem, 4vw, 3.4rem)',
            fontWeight: 800,
            lineHeight: 1.15,
            color: '#ffffff',
            letterSpacing: '-0.03em',
            marginBottom: '18px'
          }}>
            Stop Chasing Classmates for Notes. Access <span style={{
              background: 'linear-gradient(135deg, #818cf8, #38bdf8)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>University-Verified</span> Study Materials.
          </h1>

          {/* Subtitle */}
          <p style={{
            fontSize: '1.1rem',
            color: 'var(--text-secondary)',
            lineHeight: 1.6,
            marginBottom: '32px',
            maxWidth: '750px'
          }}>
            UniShare connects university students across engineering and science departments. Discover high-yield handwritten revision notes, solved PYQ question banks, official syllabus blueprints, and mock papers — or contribute your own to build campus reputation.
          </p>

          {/* Action CTAs */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', alignItems: 'center' }}>
            <button
              onClick={() => onOpenAuth('signup', 'Join UniShare with your verified university student roll number to access all study materials.')}
              className="btn btn-primary"
              style={{
                padding: '14px 28px',
                fontSize: '1rem',
                fontWeight: 700,
                boxShadow: '0 8px 25px rgba(99, 102, 241, 0.4)'
              }}
            >
              <GraduationCap size={18} /> Student Sign Up Free
            </button>

            <button
              onClick={() => onOpenAuth('signin', 'Sign in with your university credentials to view, download, and rate notes.')}
              className="btn btn-secondary"
              style={{ padding: '14px 24px', fontSize: '1rem', fontWeight: 600 }}
            >
              Sign In to Your Account
            </button>

            <button
              onClick={onExploreCatalog}
              className="btn btn-ghost"
              style={{ color: '#38bdf8', padding: '14px 20px', fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: '6px' }}
            >
              <Search size={16} /> Explore Repository Catalog <ArrowRight size={16} />
            </button>

            <button
              onClick={() => onOpenAuth('admin', 'Administrator credentials required to access the University Moderation Console.')}
              className="btn btn-ghost"
              style={{
                color: '#f87171',
                border: '1px solid rgba(239, 68, 68, 0.3)',
                padding: '10px 16px',
                fontSize: '0.85rem'
              }}
            >
              <ShieldCheck size={14} /> Admin Portal
            </button>
          </div>

          {/* Trust Stat Pills */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
            gap: '16px',
            marginTop: '44px',
            paddingTop: '28px',
            borderTop: '1px solid rgba(255, 255, 255, 0.1)'
          }}>
            <div>
              <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#fff' }}>5,200+</div>
              <div style={{ fontSize: '0.78rem', color: '#94a3b8' }}>Verified Students</div>
            </div>
            <div>
              <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#38bdf8' }}>850+</div>
              <div style={{ fontSize: '0.78rem', color: '#94a3b8' }}>Academic Files</div>
            </div>
            <div>
              <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#34d399' }}>100%</div>
              <div style={{ fontSize: '0.78rem', color: '#94a3b8' }}>Syllabus Aligned</div>
            </div>
            <div>
              <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#f59e0b' }}>4.9 ★</div>
              <div style={{ fontSize: '0.78rem', color: '#94a3b8' }}>Peer Rating Average</div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. OVERALL WEBSITE OVERVIEW — WHY UNISHARE? */}
      <section style={{ marginBottom: '56px' }}>
        <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 36px' }}>
          <span style={{ fontSize: '0.82rem', color: '#818cf8', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            Comprehensive Platform Overview
          </span>
          <h2 style={{ fontSize: '2.1rem', color: '#fff', marginTop: '6px', marginBottom: '12px' }}>
            Everything You Need to Ace Semester Exams
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}>
            UniShare replaces fragmented WhatsApp groups, broken Google Drive links, and messy email threads with a centralized, verified, peer-audited campus repository.
          </p>
        </div>

        {/* 4 Feature Pillar Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
          <div className="glass-card" style={{ padding: '28px' }}>
            <div style={{
              width: '48px',
              height: '48px',
              borderRadius: '12px',
              background: 'rgba(99, 102, 241, 0.15)',
              border: '1px solid rgba(99, 102, 241, 0.35)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#818cf8',
              marginBottom: '18px'
            }}>
              <ShieldCheck size={24} />
            </div>
            <h3 style={{ fontSize: '1.2rem', color: '#fff', marginBottom: '8px' }}>
              Roll-Number Verified Contributors
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.5 }}>
              Every note, solution, and paper is linked directly to a verified university student with their official branch, roll ID, and semester — ensuring high authenticity.
            </p>
          </div>

          <div className="glass-card" style={{ padding: '28px' }}>
            <div style={{
              width: '48px',
              height: '48px',
              borderRadius: '12px',
              background: 'rgba(6, 182, 212, 0.15)',
              border: '1px solid rgba(6, 182, 212, 0.35)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#06b6d4',
              marginBottom: '18px'
            }}>
              <Eye size={24} />
            </div>
            <h3 style={{ fontSize: '1.2rem', color: '#fff', marginBottom: '8px' }}>
              Interactive Online Document Viewer
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.5 }}>
              View full multi-chapter study sheets, diagrams, images, and embedded PDF question papers directly inside your browser window without downloading clutter.
            </p>
          </div>

          <div className="glass-card" style={{ padding: '28px' }}>
            <div style={{
              width: '48px',
              height: '48px',
              borderRadius: '12px',
              background: 'rgba(16, 185, 129, 0.15)',
              border: '1px solid rgba(16, 185, 129, 0.35)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#10b981',
              marginBottom: '18px'
            }}>
              <Star size={24} />
            </div>
            <h3 style={{ fontSize: '1.2rem', color: '#fff', marginBottom: '8px' }}>
              Peer Rating & Reputation Points
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.5 }}>
              Students rate materials 1 to 5 stars with written reviews. Contributors earn +30 reputation points per upload and gain badges as branch toppers.
            </p>
          </div>

          <div className="glass-card" style={{ padding: '28px' }}>
            <div style={{
              width: '48px',
              height: '48px',
              borderRadius: '12px',
              background: 'rgba(239, 68, 68, 0.15)',
              border: '1px solid rgba(239, 68, 68, 0.35)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ef4444',
              marginBottom: '18px'
            }}>
              <School size={24} />
            </div>
            <h3 style={{ fontSize: '1.2rem', color: '#fff', marginBottom: '8px' }}>
              Dean & Faculty Moderation Queue
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.5 }}>
              Academic integrity is enforced with an automated student reporting workflow backed by a dedicated Dean of Academics moderation dashboard.
            </p>
          </div>
        </div>
      </section>

      {/* 3. FIVE CORE RESOURCE CATEGORIES */}
      <section style={{ marginBottom: '56px' }}>
        <div style={{
          borderRadius: 'var(--radius-xl)',
          background: 'rgba(15, 23, 42, 0.7)',
          border: '1px solid var(--border-subtle)',
          padding: '36px'
        }}>
          <div style={{ marginBottom: '28px' }}>
            <span style={{ fontSize: '0.8rem', color: '#38bdf8', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Repository Taxonomy
            </span>
            <h2 style={{ fontSize: '1.8rem', color: '#fff', marginTop: '4px' }}>
              Five Curated Study Material Categories
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              Organized systematically by Department, Semester, and Subject code
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '16px' }}>
            <div style={{ padding: '20px', borderRadius: 'var(--radius-md)', background: 'rgba(99, 102, 241, 0.08)', border: '1px solid rgba(99, 102, 241, 0.25)' }}>
              <div style={{ color: '#818cf8', fontWeight: 700, fontSize: '1.1rem', marginBottom: '6px' }}>📝 Notes</div>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                Handwritten summaries, equation sheets, and chapter mind maps created by batch toppers.
              </p>
            </div>

            <div style={{ padding: '20px', borderRadius: 'var(--radius-md)', background: 'rgba(239, 68, 68, 0.08)', border: '1px solid rgba(239, 68, 68, 0.25)' }}>
              <div style={{ color: '#f87171', fontWeight: 700, fontSize: '1.1rem', marginBottom: '6px' }}>📑 Solved PYQs</div>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                5-year university exam question papers with verified step-by-step solutions and mark splits.
              </p>
            </div>

            <div style={{ padding: '20px', borderRadius: 'var(--radius-md)', background: 'rgba(16, 185, 129, 0.08)', border: '1px solid rgba(16, 185, 129, 0.25)' }}>
              <div style={{ color: '#34d399', fontWeight: 700, fontSize: '1.1rem', marginBottom: '6px' }}>📋 Syllabus</div>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                Official university curriculum regulations, module credit weightages, and textbooks.
              </p>
            </div>

            <div style={{ padding: '20px', borderRadius: 'var(--radius-md)', background: 'rgba(6, 182, 212, 0.08)', border: '1px solid rgba(6, 182, 212, 0.25)' }}>
              <div style={{ color: '#22d3ee', fontWeight: 700, fontSize: '1.1rem', marginBottom: '6px' }}>🎥 Video Links</div>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                Curated playlists matching course units from top faculty, NPTEL, and video educators.
              </p>
            </div>

            <div style={{ padding: '20px', borderRadius: 'var(--radius-md)', background: 'rgba(245, 158, 11, 0.08)', border: '1px solid rgba(245, 158, 11, 0.25)' }}>
              <div style={{ color: '#fbbf24', fontWeight: 700, fontSize: '1.1rem', marginBottom: '6px' }}>🎯 Mock Tests</div>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                Department practice test packs with expected question patterns for midsems and endsems.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 4. SNEAK PEEK OF REPOSITORY SAMPLES */}
      <section style={{ marginBottom: '56px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px', flexWrap: 'wrap', gap: '12px' }}>
          <div>
            <span style={{ fontSize: '0.8rem', color: '#f59e0b', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Live Catalog Preview
            </span>
            <h2 style={{ fontSize: '1.8rem', color: '#fff', marginTop: '4px' }}>
              High-Yield Academic Materials Available Now
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              Sign in or create a student profile to view online or download these files
            </p>
          </div>

          <button
            onClick={() => onOpenAuth('signup', 'Create a free student account with your roll number to unlock full access.')}
            className="btn btn-primary"
            style={{ fontSize: '0.88rem' }}
          >
            <Lock size={15} /> Unlock Full Repository
          </button>
        </div>

        {/* Resource type tabs */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '10px',
          marginBottom: '20px'
        }}>
          {resourceCategories.map(category => {
            const isActive = activeTab === category.value;
            const count = category.value === 'All'
              ? resources.length
              : resources.filter(res => res.resourceType === category.value).length;

            return (
              <button
                key={category.value}
                type="button"
                onClick={() => setActiveTab(category.value)}
                className="btn"
                style={{
                  borderColor: isActive ? '#818cf8' : 'var(--border-subtle)',
                  background: isActive ? 'rgba(99, 102, 241, 0.18)' : 'rgba(15, 23, 42, 0.55)',
                  color: isActive ? '#c7d2fe' : 'var(--text-secondary)',
                  fontWeight: isActive ? 700 : 600,
                  boxShadow: isActive ? '0 0 0 1px rgba(129, 140, 248, 0.25)' : 'none'
                }}
              >
                {category.label} ({count})
              </button>
            );
          })}
        </div>

        {/* Sample Resources Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '20px' }}>
          {showcaseResources.map(res => (
            <div 
              key={res.id}
              className="glass-card"
              style={{
                padding: '24px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                position: 'relative'
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                  <span className="badge badge-notes" style={{ fontSize: '0.72rem' }}>
                    {res.resourceType}
                  </span>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    {res.department} • {res.semester}
                  </span>
                </div>

                <h3 style={{ fontSize: '1.18rem', color: '#fff', marginBottom: '8px', lineHeight: 1.35 }}>
                  {res.title}
                </h3>

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px', fontSize: '0.85rem' }}>
                  <span style={{ fontWeight: 600, color: '#38bdf8' }}>{res.subject}</span>
                  <span style={{ color: 'var(--text-muted)' }}>•</span>
                  <span style={{ color: 'var(--text-secondary)' }}>Session {res.academicYear}</span>
                </div>

                <p style={{
                  fontSize: '0.85rem',
                  color: 'var(--text-secondary)',
                  lineHeight: 1.5,
                  marginBottom: '16px',
                  display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden'
                }}>
                  {res.description}
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '16px' }}>
                  {res.tags?.slice(0, 3).map((tag, i) => (
                    <span key={i} style={{
                      fontSize: '0.72rem',
                      padding: '2px 8px',
                      borderRadius: '6px',
                      background: 'rgba(255, 255, 255, 0.05)',
                      color: '#cbd5e1'
                    }}>
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom Actions: Prompt user to log in */}
              <div style={{
                paddingTop: '16px',
                borderTop: '1px solid var(--border-subtle)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}>
                <div style={{ fontSize: '0.8rem', color: '#f59e0b', fontWeight: 600 }}>
                  ★ {res.rating.toFixed(1)} / 5.0 ({res.downloads} downloads)
                </div>

                <button
                  onClick={() => onViewSampleResource(res)}
                  className="btn btn-secondary"
                  style={{
                    fontSize: '0.78rem',
                    padding: '6px 12px',
                    borderColor: 'rgba(99, 102, 241, 0.4)',
                    color: '#818cf8'
                  }}
                >
                  <Lock size={12} /> Sign In to View
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. HOW IT WORKS (3 SIMPLE STEPS) */}
      <section style={{ marginBottom: '56px' }}>
        <div className="glass-panel" style={{ padding: '40px' }}>
          <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 36px' }}>
            <span style={{ fontSize: '0.82rem', color: '#34d399', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Simple Student Workflow
            </span>
            <h2 style={{ fontSize: '1.9rem', color: '#fff', marginTop: '6px' }}>
              How UniShare Works for Students
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '24px' }}>
            <div style={{ padding: '24px', borderRadius: 'var(--radius-lg)', background: 'rgba(15, 23, 42, 0.6)', border: '1px solid var(--border-subtle)' }}>
              <div style={{
                width: '36px',
                height: '36px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #6366f1, #38bdf8)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff',
                fontWeight: 800,
                marginBottom: '14px'
              }}>1</div>
              <h4 style={{ fontSize: '1.15rem', color: '#fff', marginBottom: '6px' }}>Sign Up with College Roll No</h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.86rem', lineHeight: 1.5 }}>
                Fill in your student details (Name, Branch, Semester, Roll Number). No complex verification delays — get instant access.
              </p>
            </div>

            <div style={{ padding: '24px', borderRadius: 'var(--radius-lg)', background: 'rgba(15, 23, 42, 0.6)', border: '1px solid var(--border-subtle)' }}>
              <div style={{
                width: '36px',
                height: '36px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #06b6d4, #10b981)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff',
                fontWeight: 800,
                marginBottom: '14px'
              }}>2</div>
              <h4 style={{ fontSize: '1.15rem', color: '#fff', marginBottom: '6px' }}>Find or Share Materials</h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.86rem', lineHeight: 1.5 }}>
                Filter notes by semester and subject, read PDFs/notes online without downloading, or upload your own handwritten summaries.
              </p>
            </div>

            <div style={{ padding: '24px', borderRadius: 'var(--radius-lg)', background: 'rgba(15, 23, 42, 0.6)', border: '1px solid var(--border-subtle)' }}>
              <div style={{
                width: '36px',
                height: '36px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #f59e0b, #ef4444)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff',
                fontWeight: 800,
                marginBottom: '14px'
              }}>3</div>
              <h4 style={{ fontSize: '1.15rem', color: '#fff', marginBottom: '6px' }}>Earn Campus Reputation</h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.86rem', lineHeight: 1.5 }}>
                Receive peer star reviews, upvotes, and reputation points. Climb the branch leaderboard and become a recognized topper.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CALL TO ACTION FOOTER BANNER */}
      <section style={{
        borderRadius: 'var(--radius-xl)',
        background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.2) 0%, rgba(6, 182, 212, 0.15) 100%)',
        border: '1px solid rgba(99, 102, 241, 0.4)',
        padding: '48px 36px',
        textAlign: 'center'
      }}>
        <h2 style={{ fontSize: '2rem', color: '#fff', marginBottom: '10px' }}>
          Ready for Your Upcoming Semester Exams?
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', maxWidth: '580px', margin: '0 auto 28px' }}>
          Join your university peers on UniShare. Download handwritten notes, master previous year questions, and contribute your study material.
        </p>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '14px', flexWrap: 'wrap' }}>
          <button
            onClick={() => onOpenAuth('signup', 'Create a free verified student account.')}
            className="btn btn-primary"
            style={{ padding: '12px 28px', fontSize: '0.95rem', fontWeight: 700 }}
          >
            <GraduationCap size={18} /> Register as Student
          </button>

          <button
            onClick={() => onOpenAuth('signin', 'Sign in with your university credentials.')}
            className="btn btn-secondary"
            style={{ padding: '12px 24px', fontSize: '0.95rem' }}
          >
            Sign In with Roll Number
          </button>

          <button
            onClick={() => onOpenAuth('admin', 'Admin portal login.')}
            className="btn btn-ghost"
            style={{ color: '#f87171', border: '1px solid rgba(239, 68, 68, 0.4)', padding: '12px 20px', fontSize: '0.95rem' }}
          >
            <ShieldCheck size={16} /> Admin Portal
          </button>
        </div>
      </section>
    </div>
  );
}
