import React, { useState, useEffect } from 'react';
import { 
  GraduationCap, 
  User, 
  BookOpen, 
  CheckCircle, 
  Sparkles, 
  ShieldCheck, 
  ArrowRight,
  School,
  Lock,
  AlertCircle,
  KeyRound
} from 'lucide-react';
import { DEPARTMENTS, SEMESTERS } from '../mockData';

export default function AuthModal({ 
  isOpen, 
  onClose, 
  currentUser, 
  onLogin, 
  onLogout,
  initialMode = 'signin',
  authPrompt = null 
}) {
  const [authMode, setAuthMode] = useState(initialMode); // 'signin' | 'signup' | 'admin'
  const [adminKey, setAdminKey] = useState('');
  const [adminEmail, setAdminEmail] = useState('admin@university.edu');
  const [adminError, setAdminError] = useState('');
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    rollNo: '',
    department: DEPARTMENTS[0],
    semester: SEMESTERS[4]
  });

  useEffect(() => {
    if (initialMode) {
      setAuthMode(initialMode);
    }
  }, [initialMode, isOpen]);

  if (!isOpen) return null;

  const handleStudentSubmit = (e) => {
    e.preventDefault();
    if (authMode === 'signup') {
      if (!formData.name.trim() || !formData.rollNo.trim()) {
        alert('Please fill in your Name and Roll Number');
        return;
      }
      onLogin({
        name: formData.name.trim(),
        email: formData.email.trim() || `${formData.rollNo.toLowerCase()}@university.edu`,
        rollNo: formData.rollNo.trim().toUpperCase(),
        department: formData.department,
        semester: formData.semester,
        role: 'student',
        reputation: 25,
        uploadsCount: 0
      });
    } else {
      // Sign in
      const defaultName = formData.name.trim() || "Aarav Sharma";
      const defaultRoll = formData.rollNo.trim().toUpperCase() || "CS21B042";
      onLogin({
        name: defaultName,
        email: formData.email.trim() || `${defaultRoll.toLowerCase()}@university.edu`,
        rollNo: defaultRoll,
        department: formData.department || "Computer Science & Engineering",
        semester: formData.semester || "Semester 5",
        role: 'student',
        reputation: 160,
        uploadsCount: 3
      });
    }
    onClose();
  };

  const handleAdminSubmit = (e) => {
    e.preventDefault();
    setAdminError('');

    // Verification check for admin
    if (!adminEmail.includes('@') || !adminKey.trim()) {
      setAdminError('Please provide administrative email and security passkey.');
      return;
    }

    // Accept valid demo credentials or admin key
    if (adminKey.trim() !== 'admin123' && adminKey.trim() !== 'admin' && adminKey.trim() !== 'ADMIN2026') {
      setAdminError('Invalid Admin Passkey. (Use demo passkey: "admin123")');
      return;
    }

    onLogin({
      name: "Dr. Rajesh Kulkarni",
      title: "Dean of Academics & Moderation",
      email: adminEmail,
      rollNo: "FAC-ADMIN-01",
      department: "University Academic Council",
      role: "admin",
      semester: "Faculty Administration",
      reputation: 9999,
      uploadsCount: 0
    });
    onClose();
  };

  const handleQuickDemoAdmin = () => {
    onLogin({
      name: "Dr. Rajesh Kulkarni",
      title: "Dean of Academics & Moderation",
      email: "admin@university.edu",
      rollNo: "FAC-ADMIN-01",
      department: "University Academic Council",
      role: "admin",
      semester: "Faculty Administration",
      reputation: 9999,
      uploadsCount: 0
    });
    onClose();
  };

  const handleQuickDemoStudent = (type) => {
    if (type === 'senior') {
      onLogin({
        name: "Aarav Sharma",
        email: "cs21b042@university.edu",
        rollNo: "CS21B042",
        department: "Computer Science & Engineering",
        semester: "Semester 5",
        role: "student",
        reputation: 185,
        uploadsCount: 6
      });
    } else {
      onLogin({
        name: "Priya Nair",
        email: "ec23b018@university.edu",
        rollNo: "EC23B018",
        department: "Electronics & Communication",
        semester: "Semester 3",
        role: "student",
        reputation: 95,
        uploadsCount: 2
      });
    }
    onClose();
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      backgroundColor: 'rgba(5, 8, 16, 0.88)',
      backdropFilter: 'blur(10px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1100,
      padding: '20px'
    }}>
      <div className={`glass-panel animate-fade-in auth-modal-panel${currentUser ? ' auth-profile-panel' : ''}`} style={{
        maxWidth: '520px',
        width: '100%',
        padding: '32px',
        boxShadow: 'var(--shadow-lg)',
        border: authMode === 'admin' 
          ? '1px solid rgba(239, 68, 68, 0.4)' 
          : '1px solid rgba(99, 102, 241, 0.35)',
        position: 'relative'
      }}>
        {/* Close Button */}
        <button 
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            background: 'none',
            border: 'none',
            color: 'var(--text-muted)',
            fontSize: '22px',
            cursor: 'pointer',
            lineHeight: 1
          }}
        >
          &times;
        </button>

        {/* If user is already logged in, show their profile view */}
        {currentUser ? (
          <div className="auth-profile-content">
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
              <div style={{
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                background: currentUser.role === 'admin' 
                  ? 'linear-gradient(135deg, #ef4444, #dc2626)' 
                  : 'linear-gradient(135deg, #6366f1, #06b6d4)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '24px',
                fontWeight: 700,
                color: '#fff',
                boxShadow: currentUser.role === 'admin' 
                  ? '0 4px 15px rgba(239, 68, 68, 0.4)' 
                  : '0 4px 15px rgba(99, 102, 241, 0.4)'
              }}>
                {currentUser.name.charAt(0)}
              </div>
              <div>
                <h3 className="auth-profile-name" style={{ fontSize: '1.4rem', color: '#fff' }}>{currentUser.name}</h3>
                <p className="auth-profile-meta" style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  {currentUser.rollNo} • {currentUser.semester}
                </p>
                <span 
                  className="badge auth-profile-badge"
                  style={{ 
                    marginTop: '6px',
                    background: currentUser.role === 'admin' ? 'rgba(239, 68, 68, 0.2)' : 'rgba(99, 102, 241, 0.2)',
                    color: currentUser.role === 'admin' ? '#f87171' : '#818cf8',
                    border: currentUser.role === 'admin' ? '1px solid rgba(239, 68, 68, 0.4)' : '1px solid rgba(99, 102, 241, 0.4)'
                  }}
                >
                  <ShieldCheck size={13} /> {currentUser.role === 'admin' ? 'System Administrator' : 'Verified University Student'}
                </span>
              </div>
            </div>

            <div className="auth-profile-details" style={{
              background: 'rgba(15, 23, 42, 0.6)',
              borderRadius: 'var(--radius-md)',
              padding: '16px',
              border: '1px solid var(--border-subtle)',
              marginBottom: '24px',
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '12px'
            }}>
              <div>
                <span className="auth-profile-label" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Department</span>
                <p className="auth-profile-value" style={{ fontSize: '0.9rem', fontWeight: 600, color: '#e2e8f0' }}>{currentUser.department}</p>
              </div>
              <div>
                <span className="auth-profile-label" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Reputation Points</span>
                <p className="auth-profile-value" style={{ fontSize: '0.9rem', fontWeight: 600, color: '#f59e0b' }}>⭐ {currentUser.reputation || 0} pts</p>
              </div>
              <div>
                <span className="auth-profile-label" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Role Access</span>
                <p className="auth-profile-value" style={{ fontSize: '0.9rem', fontWeight: 600, color: currentUser.role === 'admin' ? '#f87171' : '#10b981' }}>
                  {currentUser.role === 'admin' ? 'Super Admin' : 'Student Peer'}
                </p>
              </div>
              <div>
                <span className="auth-profile-label" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Account Email</span>
                <p className="auth-profile-value" style={{ fontSize: '0.85rem', fontWeight: 500, color: '#94a3b8', wordBreak: 'break-all' }}>{currentUser.email}</p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px' }}>
              <button 
                onClick={() => { onLogout(); onClose(); }} 
                className="btn btn-secondary auth-profile-signout"
                style={{ flex: 1, borderColor: '#ef4444', color: '#f87171' }}
              >
                Sign Out
              </button>
              <button 
                onClick={onClose} 
                className="btn btn-primary auth-profile-continue"
                style={{ flex: 1 }}
              >
                Continue Browsing
              </button>
            </div>
          </div>
        ) : (
          <div>
            {/* Context Prompt Banner if user was blocked from viewing/uploading */}
            {authPrompt && (
              <div style={{
                padding: '12px 16px',
                borderRadius: 'var(--radius-md)',
                background: 'rgba(245, 158, 11, 0.12)',
                border: '1px solid rgba(245, 158, 11, 0.35)',
                color: '#fef3c7',
                fontSize: '0.86rem',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                marginBottom: '20px'
              }}>
                <AlertCircle size={18} color="#f59e0b" style={{ flexShrink: 0 }} />
                <span>{authPrompt}</span>
              </div>
            )}

            {/* Mode Switcher Tabs */}
            <div className="auth-mode-switcher" style={{
              display: 'flex',
              background: 'rgba(15, 23, 42, 0.6)',
              borderRadius: 'var(--radius-md)',
              padding: '4px',
              border: '1px solid var(--border-subtle)',
              marginBottom: '24px'
            }}>
              <button
                type="button"
                onClick={() => setAuthMode('signin')}
                className="auth-mode-tab"
                aria-pressed={authMode === 'signin'}
                style={{
                  flex: 1,
                  padding: '8px 12px',
                  borderRadius: '6px',
                  border: 'none',
                  background: authMode === 'signin' ? 'rgba(99, 102, 241, 0.3)' : 'transparent',
                  color: authMode === 'signin' ? '#818cf8' : 'var(--text-muted)',
                  fontWeight: 600,
                  fontSize: '0.84rem',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease'
                }}
              >
                Student Login
              </button>
              <button
                type="button"
                onClick={() => setAuthMode('signup')}
                className="auth-mode-tab"
                aria-pressed={authMode === 'signup'}
                style={{
                  flex: 1,
                  padding: '8px 12px',
                  borderRadius: '6px',
                  border: 'none',
                  background: authMode === 'signup' ? 'rgba(99, 102, 241, 0.3)' : 'transparent',
                  color: authMode === 'signup' ? '#818cf8' : 'var(--text-muted)',
                  fontWeight: 600,
                  fontSize: '0.84rem',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease'
                }}
              >
                Sign Up
              </button>
              <button
                type="button"
                onClick={() => setAuthMode('admin')}
                className="auth-mode-tab"
                aria-pressed={authMode === 'admin'}
                style={{
                  flex: 1,
                  padding: '8px 12px',
                  borderRadius: '6px',
                  border: 'none',
                  background: authMode === 'admin' ? 'rgba(239, 68, 68, 0.25)' : 'transparent',
                  color: authMode === 'admin' ? '#f87171' : 'var(--text-muted)',
                  fontWeight: 600,
                  fontSize: '0.84rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '4px',
                  transition: 'all 0.15s ease'
                }}
              >
                <Lock size={12} /> Admin
              </button>
            </div>

            {/* TAB: ADMIN LOGIN */}
            {authMode === 'admin' ? (
              <div>
                <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                  <div style={{
                    display: 'inline-flex',
                    padding: '12px',
                    borderRadius: '16px',
                    background: 'rgba(239, 68, 68, 0.15)',
                    marginBottom: '10px',
                    color: '#ef4444',
                    border: '1px solid rgba(239, 68, 68, 0.35)'
                  }}>
                    <Lock size={28} />
                  </div>
                  <h2 style={{ fontSize: '1.45rem', color: '#fff', marginBottom: '4px' }}>
                    University Admin Portal
                  </h2>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                    Access restricted to Dean of Academics and appointed moderators
                  </p>
                </div>

                {/* Quick 1-Click Admin Demo Access */}
                <div style={{
                  background: '#fff8e9',
                  padding: '12px 14px',
                  borderRadius: 'var(--radius-md)',
                  border: '1px dashed #c9a98a',
                  marginBottom: '20px'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span style={{ fontSize: '0.8rem', color: '#6b463e', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '5px' }}>
                      <Sparkles size={13} /> Demo Credentials:
                    </span>
                    <span style={{ fontSize: '0.74rem', color: '#63483f' }}>Passkey: <code>admin123</code></span>
                  </div>
                  <button 
                    type="button" 
                    onClick={handleQuickDemoAdmin}
                    className="btn btn-secondary"
                    style={{
                      width: '100%',
                      background: '#6b463e',
                      borderColor: '#6b463e',
                      color: '#fff3d3',
                      fontSize: '0.82rem',
                      padding: '8px'
                    }}
                  >
                    ⚡ Quick Admin Sign-In (Dean of Academics)
                  </button>
                </div>

                {adminError && (
                  <div style={{ color: '#ef4444', fontSize: '0.82rem', marginBottom: '12px', textAlign: 'center' }}>
                    {adminError}
                  </div>
                )}

                <form onSubmit={handleAdminSubmit}>
                  <div className="form-group">
                    <label className="form-label">Administrator University Email</label>
                    <input 
                      type="email" 
                      className="form-control"
                      value={adminEmail}
                      onChange={(e) => setAdminEmail(e.target.value)}
                      placeholder="admin@university.edu"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Security Passkey</label>
                    <input 
                      type="password" 
                      className="form-control"
                      value={adminKey}
                      onChange={(e) => setAdminKey(e.target.value)}
                      placeholder="Enter passkey (e.g. admin123)"
                      required
                    />
                  </div>

                  <button 
                    type="submit" 
                    className="btn btn-primary"
                    style={{
                      width: '100%',
                      marginTop: '10px',
                      padding: '12px',
                      background: 'linear-gradient(135deg, #ef4444, #dc2626)',
                      borderColor: '#ef4444'
                    }}
                  >
                    <ShieldCheck size={16} /> Authenticate as Administrator
                  </button>
                </form>
              </div>
            ) : (
              /* TAB: STUDENT SIGN IN / SIGN UP */
              <div>
                <div style={{ textAlign: 'center', marginBottom: '18px' }}>
                  <div style={{
                    display: 'inline-flex',
                    padding: '12px',
                    borderRadius: '16px',
                    background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.2), rgba(6, 182, 212, 0.2))',
                    marginBottom: '8px',
                    color: '#818cf8',
                    border: '1px solid rgba(99, 102, 241, 0.3)'
                  }}>
                    <GraduationCap size={28} />
                  </div>
                  <h2 style={{ fontSize: '1.45rem', marginBottom: '4px', color: '#fff' }}>
                    {authMode === 'signup' ? "Student Registration" : "Student Peer Sign In"}
                  </h2>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                    {authMode === 'signup' 
                      ? "Register with your verified college roll number to upload and view repository notes" 
                      : "Sign in with your campus details to access study materials"}
                  </p>
                </div>

                {/* Quick Demo Pre-fills for Students */}
                {authMode === 'signin' && (
                  <div style={{
                    background: 'rgba(99, 102, 241, 0.08)',
                    padding: '10px 12px',
                    borderRadius: 'var(--radius-md)',
                    border: '1px dashed rgba(99, 102, 241, 0.4)',
                    marginBottom: '18px'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.78rem', color: '#a5b4fc', marginBottom: '6px' }}>
                      <Sparkles size={13} /> 1-Click Demo Profiles:
                    </div>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button 
                        type="button" 
                        onClick={() => handleQuickDemoStudent('senior')} 
                        className="btn btn-secondary"
                        style={{ fontSize: '0.78rem', padding: '6px 10px', flex: 1 }}
                      >
                        Senior (CS21B042)
                      </button>
                      <button 
                        type="button" 
                        onClick={() => handleQuickDemoStudent('junior')} 
                        className="btn btn-secondary"
                        style={{ fontSize: '0.78rem', padding: '6px 10px', flex: 1 }}
                      >
                        Sophomore (EC23B018)
                      </button>
                    </div>
                  </div>
                )}

                <form onSubmit={handleStudentSubmit}>
                  <div className="form-group">
                    <label className="form-label">Full Name</label>
                    <input 
                      type="text" 
                      className="form-control"
                      placeholder="e.g. Aarav Sharma"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      required={authMode === 'signup'}
                    />
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                    <div className="form-group">
                      <label className="form-label">Roll Number / Student ID</label>
                      <input 
                        type="text" 
                        className="form-control"
                        placeholder="e.g. CS21B042"
                        value={formData.rollNo}
                        onChange={(e) => setFormData({...formData, rollNo: e.target.value})}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Semester</label>
                      <select 
                        className="form-control"
                        value={formData.semester}
                        onChange={(e) => setFormData({...formData, semester: e.target.value})}
                      >
                        {SEMESTERS.map(sem => (
                          <option key={sem} value={sem}>{sem}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Department / Branch</label>
                    <select 
                      className="form-control"
                      value={formData.department}
                      onChange={(e) => setFormData({...formData, department: e.target.value})}
                    >
                      {DEPARTMENTS.map(dept => (
                        <option key={dept} value={dept}>{dept}</option>
                      ))}
                    </select>
                  </div>

                  {authMode === 'signup' && (
                    <div className="form-group">
                      <label className="form-label">University Email</label>
                      <input 
                        type="email" 
                        className="form-control"
                        placeholder="rollno@university.edu"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                      />
                    </div>
                  )}

                  <button 
                    type="submit" 
                    className="btn btn-primary"
                    style={{ width: '100%', marginTop: '10px', padding: '12px' }}
                  >
                    {authMode === 'signup' ? "Create Verified Student Account" : "Sign In to UniShare"}
                  </button>

                  <div style={{ textAlign: 'center', marginTop: '14px' }}>
                    <button
                      type="button"
                      onClick={() => setAuthMode(authMode === 'signup' ? 'signin' : 'signup')}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: 'var(--primary)',
                        fontSize: '0.84rem',
                        cursor: 'pointer',
                        textDecoration: 'underline'
                      }}
                    >
                      {authMode === 'signup' ? "Already have an account? Sign In" : "New student? Create an account"}
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
