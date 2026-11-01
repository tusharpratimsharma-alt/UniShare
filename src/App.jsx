import React, { useState, useMemo } from 'react';
import { 
  GraduationCap, 
  Upload, 
  Search, 
  User, 
  BookMarked, 
  Award, 
  Flame, 
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  FolderOpen,
  Filter,
  Sparkles,
  Layers,
  ChevronDown,
  Info
} from 'lucide-react';
import confetti from 'canvas-confetti';

import { initialResources, DEPARTMENTS, SEMESTERS, RESOURCE_TYPES } from './mockData';
import DashboardHero from './components/DashboardHero';
import UploadModule from './components/UploadModule';
import FilterSidebar from './components/FilterSidebar';
import ResourceCard from './components/ResourceCard';
import ResourceViewerModal from './components/ResourceViewerModal';
import AuthModal from './components/AuthModal';
import AdminDashboard from './components/AdminDashboard';
import InitialPublicDashboard from './components/InitialPublicDashboard';
import ThemeSwitcher from './components/ThemeSwitcher';

export default function App() {
  // State: resources
  const [resources, setResources] = useState(initialResources);
  
  // Navigation: 'dashboard' | 'browse' | 'upload' | 'admin'
  const [currentView, setCurrentView] = useState('dashboard');
  
  // Authentication state — starts as null by default so user must log in or sign up
  const [currentUser, setCurrentUser] = useState(null);
  
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authInitialMode, setAuthInitialMode] = useState('signin');
  const [authPrompt, setAuthPrompt] = useState(null);

  const [viewingResourceId, setViewingResourceId] = useState(null);
  const viewingResource = viewingResourceId ? (resources.find(r => r.id === viewingResourceId) || null) : null;
  
  // Toast notifications
  const [toastMessage, setToastMessage] = useState(null);

  // Search & Filter State
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    department: 'All',
    semester: 'All',
    resourceType: 'All',
    subject: '',
    sortBy: 'topRanked'
  });

  const showToast = (msg, type = 'success') => {
    setToastMessage({ msg, type });
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleResetFilters = () => {
    setFilters({
      department: 'All',
      semester: 'All',
      resourceType: 'All',
      subject: '',
      sortBy: 'topRanked'
    });
    setSearchTerm('');
  };

  // Filter & Sort calculation
  const filteredResources = useMemo(() => {
    return resources.filter(res => {
      // Exclude reported/hidden items
      if (res.reported) return false;

      // Text search in title, tags, description, subject
      const searchMatch = !searchTerm.trim() || (
        res.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        res.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
        res.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (res.tags && res.tags.some(t => t.toLowerCase().includes(searchTerm.toLowerCase())))
      );

      // Department filter
      const deptMatch = filters.department === 'All' || res.department === filters.department;

      // Semester filter
      const semMatch = filters.semester === 'All' || res.semester === filters.semester;

      // Resource Type filter
      const typeMatch = filters.resourceType === 'All' || res.resourceType === filters.resourceType;

      // Subject keyword filter
      const subjMatch = !filters.subject.trim() || res.subject.toLowerCase().includes(filters.subject.toLowerCase());

      return searchMatch && deptMatch && semMatch && typeMatch && subjMatch;
    }).sort((a, b) => {
      if (filters.sortBy === 'topRanked') {
        // Top ranked based on composite score: rating * log(downloads + 1)
        const scoreA = (a.rating || 0) * (Math.log10(a.downloads + 2));
        const scoreB = (b.rating || 0) * (Math.log10(b.downloads + 2));
        return scoreB - scoreA;
      } else if (filters.sortBy === 'downloads') {
        return b.downloads - a.downloads;
      } else if (filters.sortBy === 'rating') {
        return b.rating - a.rating;
      } else if (filters.sortBy === 'recent') {
        return new Date(b.uploadDate) - new Date(a.uploadDate);
      }
      return 0;
    });
  }, [resources, searchTerm, filters]);

  // Top resources for hero highlighting
  const topRankedResources = useMemo(() => {
    return [...resources]
      .filter(r => !r.reported)
      .sort((a, b) => (b.rating * b.downloads) - (a.rating * a.downloads))
      .slice(0, 3);
  }, [resources]);

  // Handlers
  const handleUploadSuccess = (newRes) => {
    setResources(prev => [newRes, ...prev]);
    if (currentUser) {
      setCurrentUser(prev => ({
        ...prev,
        uploadsCount: (prev?.uploadsCount || 0) + 1,
        reputation: (prev?.reputation || 0) + 30
      }));
    }
    showToast(`"${newRes.title}" successfully added to repository! (+30 Reputation)`, 'success');
    setCurrentView('browse');
  };

  const handleView = (resource) => {
    if (!currentUser) {
      setAuthInitialMode('signin');
      setAuthPrompt('Please sign in or register with your university roll number to view study materials online.');
      setIsAuthOpen(true);
      showToast('Please sign in or register to view resources online.', 'warning');
      return;
    }
    setViewingResourceId(resource.id);
  };

  const handleUploadNav = () => {
    if (!currentUser) {
      setAuthInitialMode('signin');
      setAuthPrompt('Please sign in or create a student account to contribute study resources.');
      setIsAuthOpen(true);
      showToast('You must log in to upload study resources.', 'warning');
      return;
    }
    setCurrentView('upload');
  };

  const handleAdminNav = () => {
    if (!currentUser || currentUser.role !== 'admin') {
      setAuthInitialMode('admin');
      setAuthPrompt('Administrator credentials required to access the University Moderation Console.');
      setIsAuthOpen(true);
      showToast('Please log in with administrator credentials.', 'warning');
      return;
    }
    setCurrentView('admin');
  };

  const handleDeleteResource = (resourceId) => {
    if (window.confirm('Are you sure you want to permanently delete this resource from the repository?')) {
      setResources(prev => prev.filter(r => r.id !== resourceId));
      showToast('Resource removed from university repository.', 'warning');
    }
  };

  const handleClearReport = (resourceId) => {
    setResources(prev => prev.map(r => {
      if (r.id === resourceId) {
        return { ...r, reported: false, reportReason: null };
      }
      return r;
    }));
    showToast('Report dismissed. Resource reinstated to repository.', 'success');
  };

  const handleToggleTopRanked = (resourceId) => {
    setResources(prev => prev.map(r => {
      if (r.id === resourceId) {
        return { ...r, isTopRanked: !r.isTopRanked };
      }
      return r;
    }));
    showToast('Featured top-ranked status updated.', 'info');
  };

  const handleRate = (resourceId, ratingVal, comment) => {
    if (!currentUser) {
      setAuthInitialMode('signin');
      setAuthPrompt('Please sign in or register to rate study resources.');
      setIsAuthOpen(true);
      showToast('Please sign in to rate resources.', 'warning');
      return;
    }
    setResources(prev => prev.map(res => {
      if (res.id === resourceId) {
        const newReview = {
          id: `r-${Date.now()}`,
          userName: currentUser?.name || 'Fellow Student',
          rollNo: currentUser?.rollNo || 'STU001',
          rating: ratingVal,
          comment: comment || 'Rated resource.',
          date: new Date().toISOString().split('T')[0]
        };
        const updatedRatings = [newReview, ...(res.ratings || [])];
        const newAvg = updatedRatings.reduce((acc, curr) => acc + curr.rating, 0) / updatedRatings.length;
        return {
          ...res,
          ratings: updatedRatings,
          rating: parseFloat(newAvg.toFixed(1)),
          ratingCount: updatedRatings.length
        };
      }
      return res;
    }));
    showToast('Your rating and feedback have been shared with fellow students!', 'success');
  };

  const handleReport = (resourceId, reason) => {
    if (!currentUser) {
      setAuthInitialMode('signin');
      setAuthPrompt('Please sign in to report inaccurate or inappropriate study materials.');
      setIsAuthOpen(true);
      showToast('Please sign in to report resources.', 'warning');
      return;
    }
    setResources(prev => prev.map(res => {
      if (res.id === resourceId) {
        return { ...res, reported: true, reportReason: reason };
      }
      return res;
    }));
    showToast('Resource flagged. Sent to University Moderation Queue for instant review.', 'warning');
  };

  const handleDownload = (resource) => {
    if (!currentUser) {
      setAuthInitialMode('signin');
      setAuthPrompt('Please sign in or register with your college credentials to download academic files.');
      setIsAuthOpen(true);
      showToast('Please sign in or register to download resources.', 'warning');
      return;
    }

    setResources(prev => prev.map(res => {
      if (res.id === resource.id) {
        return { ...res, downloads: res.downloads + 1 };
      }
      return res;
    }));

    if (resource.resourceType === 'Video Links' && resource.fileName.startsWith('http')) {
      window.open(resource.fileName, '_blank');
      showToast(`Opening lecture playlist: ${resource.title}`, 'info');
      return;
    }

    // If the resource is an uploaded image, download it directly from the object URL
    if (resource.imageUrl) {
      const link = document.createElement('a');
      link.href = resource.imageUrl;
      link.download = resource.fileName || 'study_image.png';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      showToast(`Downloaded image "${resource.fileName}" successfully!`, 'success');
      return;
    }

    // If the resource is an uploaded PDF, download it directly from the object URL
    if (resource.pdfUrl) {
      const link = document.createElement('a');
      link.href = resource.pdfUrl;
      link.download = resource.fileName || 'study_document.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      showToast(`Downloaded PDF "${resource.fileName}" successfully!`, 'success');
      return;
    }


    // Build rich, properly formatted academic study text document containing all sections
    const divider = "=".repeat(75);
    const subDivider = "-".repeat(75);
    
    let contentBody = "";
    if (resource.contentPreview?.sections && resource.contentPreview.sections.length > 0) {
      contentBody = resource.contentPreview.sections.map((sec, i) => {
        return `\n${subDivider}\nSECTION ${i + 1}: ${sec.heading}\nOverview: ${sec.summary}\n${subDivider}\n\n${sec.content}\n`;
      }).join("\n");
    } else {
      contentBody = `\n${resource.description}\n`;
    }

    const fullDocument = `${divider}
UNIVERSITY PEER ACADEMIC REPOSITORY — STUDY RESOURCE EXPORT
${divider}
TITLE:           ${resource.title}
COURSE/SUBJECT:  ${resource.subject}
DEPARTMENT:      ${resource.department}
SEMESTER:        ${resource.semester}
ACADEMIC YEAR:   ${resource.academicYear}
RESOURCE TYPE:   ${resource.resourceType}
CONTRIBUTOR:     ${resource.author.name} (Roll No: ${resource.author.rollNo})
DATE PUBLISHED:  ${resource.uploadDate}
PEER RATING:     ${resource.rating.toFixed(1)} / 5.0 (${resource.ratingCount || resource.ratings?.length || 1} peer votes)
KEYWORDS/TAGS:   ${resource.tags ? resource.tags.join(', ') : 'None'}
${divider}

DOCUMENT OVERVIEW:
${resource.description}

${contentBody}

${divider}
STUDENT FEEDBACK & PEER AUDIT LOG:
${resource.ratings && resource.ratings.length > 0 
  ? resource.ratings.map(r => `• [${r.rating}★] ${r.userName} (${r.rollNo}): "${r.comment}" (${r.date})`).join('\n')
  : '• Verified by peer academic community.'}

${divider}
Exported via UniShare Student Platform • For personal study and exam preparation.
${divider}
`;

    // Trigger download with correct file naming and text/plain MIME
    const blob = new Blob([fullDocument], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    const safeSubject = resource.subject.replace(/[^a-zA-Z0-9]/g, '_');
    link.download = `${safeSubject}_${resource.resourceType.slice(0, 5).replace(/\s/g, '')}_StudyNotes.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    showToast(`Downloaded "${resource.title}" successfully! File saved to your downloads.`, 'success');
  };

  const totalDownloads = useMemo(() => {
    return resources.reduce((acc, curr) => acc + (curr.downloads || 0), 0);
  }, [resources]);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Toast Banner */}
      {toastMessage && (
        <div style={{
          position: 'fixed',
          top: '20px',
          right: '24px',
          zIndex: 9999,
          background: toastMessage.type === 'warning' ? '#b45309' : toastMessage.type === 'info' ? '#0369a1' : '#047857',
          color: '#ffffff',
          padding: '14px 22px',
          borderRadius: 'var(--radius-md)',
          boxShadow: 'var(--shadow-lg)',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          fontWeight: 600,
          animation: 'fadeIn 0.25s ease'
        }}>
          {toastMessage.type === 'warning' ? <AlertTriangle size={20} /> : <CheckCircle2 size={20} />}
          <span>{toastMessage.msg}</span>
        </div>
      )}

      {/* TOP NAVIGATION BAR */}
      <header style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        background: 'rgba(11, 15, 25, 0.85)',
        backdropFilter: 'blur(16px)',
        borderBottom: '1px solid var(--border-subtle)',
        padding: '14px 28px'
      }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          {/* Logo */}
          <div 
            onClick={() => setCurrentView('dashboard')}
            style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}
          >
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, #6366f1, #06b6d4)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
              boxShadow: '0 4px 12px rgba(99, 102, 241, 0.4)'
            }}>
              <GraduationCap size={24} />
            </div>
            <div>
              <span style={{ fontSize: '1.3rem', fontWeight: 800, letterSpacing: '-0.02em', color: '#fff' }}>
                Uni<span style={{ color: '#818cf8' }}>Share</span>
              </span>
              <div style={{ fontSize: '0.68rem', color: '#94a3b8', letterSpacing: '0.04em', textTransform: 'uppercase', marginTop: '-2px' }}>
                Campus Peer Repository
              </div>
            </div>
          </div>

          {/* Center Navigation Links */}
          <nav style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <button 
              onClick={() => setCurrentView('dashboard')}
              className={`btn ${currentView === 'dashboard' ? 'btn-secondary' : 'btn-ghost'}`}
              style={{
                background: currentView === 'dashboard' ? 'rgba(99, 102, 241, 0.15)' : 'transparent',
                borderColor: currentView === 'dashboard' ? 'rgba(99, 102, 241, 0.4)' : 'transparent'
              }}
            >
              Dashboard
            </button>

            <button 
              onClick={() => setCurrentView('browse')}
              className={`btn ${currentView === 'browse' ? 'btn-secondary' : 'btn-ghost'}`}
              style={{
                background: currentView === 'browse' ? 'rgba(99, 102, 241, 0.15)' : 'transparent',
                borderColor: currentView === 'browse' ? 'rgba(99, 102, 241, 0.4)' : 'transparent'
              }}
            >
              Browse Repository ({resources.filter(r => !r.reported).length})
            </button>

            <button 
              onClick={handleUploadNav}
              className="btn btn-primary"
              style={{ padding: '8px 16px' }}
            >
              <Upload size={16} /> Upload Resource
            </button>

            {/* Admin Console Navigation Item - Only shows if logged in as Admin */}
            {currentUser?.role === 'admin' && (
              <button 
                onClick={() => setCurrentView('admin')}
                className="btn"
                style={{
                  background: currentView === 'admin' ? '#ef4444' : 'rgba(239, 68, 68, 0.15)',
                  borderColor: '#ef4444',
                  color: currentView === 'admin' ? '#fff' : '#f87171',
                  padding: '8px 16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontWeight: 700
                }}
              >
                <ShieldCheck size={16} /> Admin Console
                {resources.filter(r => r.reported).length > 0 && (
                  <span style={{
                    padding: '2px 6px',
                    borderRadius: '10px',
                    background: '#fff',
                    color: '#ef4444',
                    fontSize: '0.7rem',
                    fontWeight: 800
                  }}>
                    {resources.filter(r => r.reported).length}
                  </span>
                )}
              </button>
            )}
          </nav>

          {/* User Profile / Auth Button */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            {currentUser ? (
              <button 
                onClick={() => setIsAuthOpen(true)}
                className="btn btn-secondary"
                style={{
                  padding: '6px 14px',
                  borderRadius: 'var(--radius-full)',
                  borderColor: currentUser.role === 'admin' ? 'rgba(239, 68, 68, 0.5)' : undefined
                }}
              >
                <div style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '50%',
                  background: currentUser.role === 'admin' ? 'linear-gradient(135deg, #ef4444, #dc2626)' : 'linear-gradient(135deg, #6366f1, #38bdf8)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '11px',
                  fontWeight: 700,
                  color: '#fff'
                }}>
                  {currentUser.name.charAt(0)}
                </div>
                <div style={{ textAlign: 'left', lineHeight: 1.2 }}>
                  <div style={{ fontSize: '0.82rem', fontWeight: 600 }}>{currentUser.name.split(' ')[0]}</div>
                  <div style={{ fontSize: '0.68rem', color: currentUser.role === 'admin' ? '#f87171' : '#94a3b8' }}>
                    {currentUser.role === 'admin' ? 'Administrator' : currentUser.rollNo}
                  </div>
                </div>
              </button>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <button 
                  onClick={handleAdminNav}
                  className="btn btn-ghost"
                  style={{
                    color: '#f87171',
                    border: '1px solid rgba(239, 68, 68, 0.35)',
                    padding: '6px 12px',
                    fontSize: '0.82rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '5px'
                  }}
                  title="Administrative Portal Access"
                >
                  <ShieldCheck size={14} /> Admin Portal
                </button>
                <button 
                  onClick={() => {
                    setAuthInitialMode('signin');
                    setAuthPrompt(null);
                    setIsAuthOpen(true);
                  }}
                  className="btn btn-primary"
                  style={{ padding: '7px 16px', fontSize: '0.84rem' }}
                >
                  <User size={15} /> Sign In
                </button>
              </div>
            )}

            {/* Top Corner Theme Switcher (Dark, White, Default) */}
            <ThemeSwitcher showToast={showToast} />
          </div>
        </div>
      </header>

      {/* MAIN CONTENT AREA */}
      <main style={{ maxWidth: '1280px', margin: '0 auto', padding: '32px 24px', flex: 1, width: '100%' }}>
        {/* VIEW 1: DASHBOARD */}
        {currentView === 'dashboard' && (
          !currentUser ? (
            /* PUBLIC / INITIAL LANDING DASHBOARD (Before Sign Up / Login) */
            <InitialPublicDashboard 
              resources={resources}
              onOpenAuth={(mode, prompt) => {
                setAuthInitialMode(mode || 'signin');
                setAuthPrompt(prompt || null);
                setIsAuthOpen(true);
              }}
              onExploreCatalog={() => setCurrentView('browse')}
              onViewSampleResource={handleView}
            />
          ) : (
            /* AUTHENTICATED USER DASHBOARD (After Login / Sign Up) */
            <div>
              <DashboardHero 
                onNavigate={(view) => {
                  if (view === 'upload') handleUploadNav();
                  else setCurrentView(view);
                }}
                currentUser={currentUser}
                onOpenAuth={() => {
                  setAuthInitialMode('signin');
                  setAuthPrompt('Please sign in or register to upload resources.');
                  setIsAuthOpen(true);
                }}
                totalResources={resources.filter(r => !r.reported).length}
                totalDownloads={totalDownloads}
              />

              {/* TOP RANKED STUDY RESOURCES SECTION */}
              <div style={{ marginTop: '20px', marginBottom: '40px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <Flame size={22} color="#f59e0b" />
                      <h2 style={{ fontSize: '1.6rem' }}>Most Useful & Top Ranked Resources</h2>
                    </div>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '4px' }}>
                      Highest rated materials compiled by branch toppers and peer voted by students
                    </p>
                  </div>

                  <button 
                    onClick={() => setCurrentView('browse')}
                    className="btn btn-ghost"
                    style={{ color: '#818cf8', display: 'flex', alignItems: 'center', gap: '6px' }}
                  >
                    View full repository <ArrowRight size={16} />
                  </button>
                </div>

                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
                  gap: '20px'
                }}>
                  {topRankedResources.map(res => (
                    <ResourceCard 
                      key={res.id}
                      resource={res}
                      currentUser={currentUser}
                      onRate={handleRate}
                      onReport={handleReport}
                      onDownload={handleDownload}
                      onView={handleView}
                      isTopRanked={true}
                    />
                  ))}
                </div>
              </div>

              {/* WHY PEER-TO-PEER SECTION */}
              <div className="glass-panel" style={{ padding: '32px', marginTop: '40px' }}>
                <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 32px' }}>
                  <h3 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>Engineered for Campus Academic Success</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                    No more chasing classmates on chat apps for notes or syllabus copies on the eve of semester exams.
                  </p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '24px' }}>
                  <div style={{ padding: '20px', borderRadius: '12px', background: 'rgba(15, 23, 42, 0.5)', border: '1px solid var(--border-subtle)' }}>
                    <div style={{ color: '#818cf8', marginBottom: '12px' }}><ShieldCheck size={28} /></div>
                    <h4 style={{ fontSize: '1.1rem', marginBottom: '6px' }}>Student Roll Verified</h4>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                      Materials are tied to verified student IDs and branches, ensuring notes match your exact university syllabus.
                    </p>
                  </div>

                  <div style={{ padding: '20px', borderRadius: '12px', background: 'rgba(15, 23, 42, 0.5)', border: '1px solid var(--border-subtle)' }}>
                    <div style={{ color: '#38bdf8', marginBottom: '12px' }}><Award size={28} /></div>
                    <h4 style={{ fontSize: '1.1rem', marginBottom: '6px' }}>Peer Rating & Moderation</h4>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                      Transparent 1-5 star reviews and automated community reporting keep outdated or blurry scans out of the repository.
                    </p>
                  </div>

                  <div style={{ padding: '20px', borderRadius: '12px', background: 'rgba(15, 23, 42, 0.5)', border: '1px solid var(--border-subtle)' }}>
                    <div style={{ color: '#34d399', marginBottom: '12px' }}><Sparkles size={28} /></div>
                    <h4 style={{ fontSize: '1.1rem', marginBottom: '6px' }}>5 Resource Categories</h4>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                      From handwritten lecture notes and 5-year solved PYQs to syllabus blueprints, mock tests, and video playlists.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )
        )}

        {/* VIEW 2: UPLOAD MODULE */}
        {currentView === 'upload' && (
          <UploadModule 
            currentUser={currentUser}
            onUploadSuccess={handleUploadSuccess}
            onCancel={() => setCurrentView('browse')}
          />
        )}

        {/* VIEW 3: BROWSE & FILTER REPOSITORY */}
        {currentView === 'browse' && (
          <div>
            {/* Top Search Bar & Action Header */}
            <div style={{
              background: 'linear-gradient(135deg, rgba(30, 41, 59, 0.7) 0%, rgba(15, 23, 42, 0.8) 100%)',
              padding: '24px',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--border-subtle)',
              marginBottom: '28px',
              boxShadow: 'var(--shadow-sm)'
            }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                  <h2 style={{ fontSize: '1.6rem', marginBottom: '4px' }}>University Academic Repository</h2>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                    Search through verified lecture materials, question banks, and notes
                  </p>
                </div>

                <button 
                  onClick={() => {
                    if (!currentUser) setIsAuthOpen(true);
                    else setCurrentView('upload');
                  }}
                  className="btn btn-primary"
                >
                  <Upload size={16} /> Upload New Material
                </button>
              </div>

              {/* Main Search Input */}
              <div style={{ position: 'relative', marginTop: '18px' }}>
                <Search 
                  size={20} 
                  style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} 
                />
                <input 
                  type="text"
                  className="form-control"
                  style={{ paddingLeft: '48px', fontSize: '1rem', paddingBlock: '14px', borderRadius: 'var(--radius-md)' }}
                  placeholder="Search by subject name, topic keywords (e.g. Operating Systems, Semaphores, PYQ 2024)..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                {searchTerm && (
                  <button 
                    onClick={() => setSearchTerm('')}
                    style={{
                      position: 'absolute',
                      right: '16px',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'none',
                      border: 'none',
                      color: 'var(--text-muted)',
                      cursor: 'pointer',
                      fontSize: '18px'
                    }}
                  >
                    &times;
                  </button>
                )}
              </div>
            </div>

            {/* Browse by resource type */}
            <div style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '10px',
              marginBottom: '24px'
            }}>
              {[{ label: 'All Resources', value: 'All' }, ...RESOURCE_TYPES.map(type => ({
                label: type === 'Previous Year Question Papers (PYQs)' ? 'PYQs'
                  : type === 'Video Links' ? 'Video Lectures'
                  : type === 'Mock Tests' ? 'Mock Tests'
                  : type,
                value: type
              }))].map(category => {
                const isActive = filters.resourceType === category.value;
                const count = category.value === 'All'
                  ? resources.filter(res => !res.reported).length
                  : resources.filter(res => !res.reported && res.resourceType === category.value).length;

                return (
                  <button
                    key={category.value}
                    type="button"
                    onClick={() => handleFilterChange('resourceType', category.value)}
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

            {/* Layout: Sidebar + Grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(260px, 300px) 1fr',
              gap: '24px',
              alignItems: 'start'
            }}>
              {/* Filter Sidebar */}
              <FilterSidebar 
                filters={filters}
                onFilterChange={handleFilterChange}
                onResetFilters={handleResetFilters}
                totalResults={filteredResources.length}
              />

              {/* Resources Listing */}
              <div>
                {/* Active filters pill list */}
                {(filters.department !== 'All' || filters.semester !== 'All' || filters.resourceType !== 'All' || filters.subject) && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center', marginBottom: '16px' }}>
                    <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Active Filters:</span>
                    {filters.department !== 'All' && (
                      <span className="badge badge-notes">
                        Dept: {filters.department} 
                        <span onClick={() => handleFilterChange('department', 'All')} style={{ cursor: 'pointer', marginLeft: '4px' }}>&times;</span>
                      </span>
                    )}
                    {filters.semester !== 'All' && (
                      <span className="badge badge-pyq">
                        {filters.semester}
                        <span onClick={() => handleFilterChange('semester', 'All')} style={{ cursor: 'pointer', marginLeft: '4px' }}>&times;</span>
                      </span>
                    )}
                    {filters.resourceType !== 'All' && (
                      <span className="badge badge-syllabus">
                        {filters.resourceType}
                        <span onClick={() => handleFilterChange('resourceType', 'All')} style={{ cursor: 'pointer', marginLeft: '4px' }}>&times;</span>
                      </span>
                    )}
                    {filters.subject && (
                      <span className="badge badge-mock">
                        Subject: "{filters.subject}"
                        <span onClick={() => handleFilterChange('subject', '')} style={{ cursor: 'pointer', marginLeft: '4px' }}>&times;</span>
                      </span>
                    )}
                  </div>
                )}

                {/* Resource Cards Grid */}
                {filteredResources.length > 0 ? (
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
                    gap: '20px'
                  }}>
                    {filteredResources.map((res, index) => (
                      <ResourceCard 
                        key={res.id}
                        resource={res}
                        currentUser={currentUser}
                        onRate={handleRate}
                        onReport={handleReport}
                        onDownload={handleDownload}
                        onView={handleView}
                        isTopRanked={index === 0 && filters.sortBy === 'topRanked'}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="glass-panel" style={{ textAlign: 'center', padding: '60px 20px' }}>
                    <div style={{
                      width: '64px',
                      height: '64px',
                      borderRadius: '50%',
                      background: 'rgba(99, 102, 241, 0.1)',
                      color: '#818cf8',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '16px'
                    }}>
                      <FolderOpen size={32} />
                    </div>
                    <h3 style={{ fontSize: '1.3rem', marginBottom: '8px' }}>No study resources found</h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', maxWidth: '450px', margin: '0 auto 20px' }}>
                      Try relaxing your search terms or department filters, or be the first student to upload materials for this course!
                    </p>
                    <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
                      <button onClick={handleResetFilters} className="btn btn-secondary">
                        Clear All Filters
                      </button>
                      <button onClick={handleUploadNav} className="btn btn-primary">
                        <Upload size={16} /> Upload Notes
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* VIEW 4: ADMIN DASHBOARD */}
        {currentView === 'admin' && (
          <AdminDashboard 
            resources={resources}
            currentUser={currentUser}
            onDeleteResource={handleDeleteResource}
            onClearReport={handleClearReport}
            onToggleTopRanked={handleToggleTopRanked}
            onViewResource={handleView}
            onOpenAdminAuth={() => {
              setAuthInitialMode('admin');
              setAuthPrompt('Administrative passkey required to access University Moderation Console.');
              setIsAuthOpen(true);
            }}
            showToast={showToast}
          />
        )}
      </main>

      {/* FOOTER */}
      <footer style={{
        borderTop: '1px solid var(--border-subtle)',
        background: 'rgba(11, 15, 25, 0.95)',
        padding: '24px 28px',
        marginTop: 'auto',
        fontSize: '0.85rem',
        color: 'var(--text-muted)'
      }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <GraduationCap size={18} color="#818cf8" />
            <span style={{ color: '#e2e8f0', fontWeight: 600 }}>UniShare Platform</span>
            <span>— Peer-to-Peer Academic Resource Repository</span>
          </div>

          <div style={{ display: 'flex', gap: '16px' }}>
            <span>Verified Student Code of Conduct</span>
            <span>•</span>
            <span>Academic Integrity Guidelines</span>
            <span>•</span>
            <span>Report Violations</span>
          </div>
        </div>
      </footer>

      {/* MODALS */}
      <AuthModal 
        isOpen={isAuthOpen}
        onClose={() => {
          setIsAuthOpen(false);
          setAuthPrompt(null);
        }}
        currentUser={currentUser}
        initialMode={authInitialMode}
        authPrompt={authPrompt}
        onLogin={(user) => {
          setCurrentUser(user);
          if (user.role === 'admin') {
            setCurrentView('admin');
            showToast(`Administrator authenticated: ${user.name}`, 'success');
          } else {
            showToast(`Signed in as ${user.name} (${user.rollNo})`, 'success');
          }
        }}
        onLogout={() => {
          setCurrentUser(null);
          setCurrentView('dashboard');
          showToast('Signed out successfully', 'info');
        }}
      />

      {viewingResource && (
        <ResourceViewerModal 
          resource={viewingResource}
          onClose={() => setViewingResourceId(null)}
          onDownload={handleDownload}
        />
      )}
    </div>
  );
}
