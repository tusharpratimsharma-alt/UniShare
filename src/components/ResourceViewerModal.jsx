import React, { useEffect, useState } from 'react';
import { 
  X, 
  Download, 
  Calendar, 
  User, 
  FileText, 
  Star, 
  ExternalLink, 
  CheckCircle, 
  ShieldCheck,
  Share2,
  BookOpen,
  Maximize2,
  Minimize2,
  ChevronRight,
  BookOpenCheck,
  Printer,
  Copy,
  Clock,
  Layers,
  Sparkles
} from 'lucide-react';

function MockTestEnvironment({ resource }) {
  const questions = resource.mockQuestions || [
    {
      id: 'default-mcq-1',
      type: 'mcq',
      prompt: 'Which format is commonly used for storing structured university resource metadata?',
      options: ['PDF only', 'JSON', 'Binary only', 'Audio only'],
      answer: 'JSON',
      explanation: 'JSON is a common text format for structured application data.'
    },
    {
      id: 'default-fill-1',
      type: 'fill',
      prompt: 'The smallest unit of digital information is called a ____.',
      acceptedAnswers: ['bit'],
      answer: 'Bit',
      explanation: 'A bit represents a binary value of 0 or 1.'
    },
    {
      id: 'default-written-1',
      type: 'written',
      prompt: 'Briefly explain why practicing mock tests can improve exam preparation.',
      answer: 'They help identify weak areas, improve time management, and build familiarity with the exam format.',
      explanation: 'Regular practice supports both conceptual recall and exam confidence.'
    }
  ];
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(resource.durationSeconds || 20 * 60);

  useEffect(() => {
    setAnswers({});
    setSubmitted(false);
    setTimeLeft(resource.durationSeconds || 20 * 60);
  }, [resource.id, resource.durationSeconds]);

  useEffect(() => {
    if (submitted || timeLeft <= 0) return undefined;
    const timer = window.setInterval(() => {
      setTimeLeft(previous => {
        if (previous <= 1) {
          window.clearInterval(timer);
          setSubmitted(true);
          return 0;
        }
        return previous - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [submitted, timeLeft === 0]);

  const setAnswer = (questionId, value) => {
    if (!submitted) setAnswers(previous => ({ ...previous, [questionId]: value }));
  };

  const normalize = value => String(value || '').trim().toLowerCase().replace(/\s+/g, ' ');

  const getResult = question => {
    const answer = normalize(answers[question.id]);
    if (question.type === 'written') return null;
    const expected = (question.acceptedAnswers || [question.answer]).map(normalize);
    return expected.includes(answer);
  };

  const submittedAutoQuestions = questions.filter(question => question.type !== 'written');
  const score = submittedAutoQuestions.filter(question => getResult(question) === true).length;
  const answeredCount = questions.filter(question => String(answers[question.id] || '').trim()).length;
  const minutes = Math.floor(timeLeft / 60);
  const seconds = String(timeLeft % 60).padStart(2, '0');

  return (
    <div className="resource-viewer-mock-test" style={{ maxWidth: '780px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', alignItems: 'center', padding: '16px', borderRadius: 'var(--radius-lg)', background: 'rgba(245, 158, 11, 0.08)', border: '1px solid rgba(245, 158, 11, 0.28)', marginBottom: '20px' }}>
        <div>
          <div style={{ fontSize: '0.78rem', color: '#fbbf24', fontWeight: 700 }}>TEST IN PROGRESS</div>
          <div style={{ color: '#fff', fontWeight: 700, marginTop: '3px' }}>{answeredCount} of {questions.length} answered</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Time remaining</div>
          <div style={{ fontSize: '1.35rem', color: timeLeft < 60 ? '#f87171' : '#fbbf24', fontWeight: 800 }}>{minutes}:{seconds}</div>
        </div>
      </div>

      {submitted && (
        <div style={{ padding: '18px', borderRadius: 'var(--radius-lg)', background: 'rgba(16, 185, 129, 0.08)', border: '1px solid rgba(16, 185, 129, 0.28)', marginBottom: '20px', color: '#d1fae5' }}>
          <strong style={{ fontSize: '1.05rem' }}>Automatic score: {score}/{submittedAutoQuestions.length}</strong>
          <div style={{ marginTop: '5px', color: '#a7f3d0', fontSize: '0.84rem' }}>Written answers are shown for self-review and are not automatically graded.</div>
        </div>
      )}

      {questions.length === 0 ? (
        <div style={{ padding: '30px', textAlign: 'center', color: 'var(--text-secondary)' }}>No questions are available for this mock test.</div>
      ) : questions.map((question, index) => {
        const result = submitted ? getResult(question) : null;
        return (
          <div key={question.id} style={{ padding: '20px', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-subtle)', background: '#0d1322', marginBottom: '14px' }}>
            <div style={{ display: 'flex', gap: '10px', marginBottom: '14px' }}>
              <span style={{ flexShrink: 0, width: '28px', height: '28px', borderRadius: '50%', background: 'rgba(99, 102, 241, 0.18)', color: '#c7d2fe', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: '0.78rem' }}>{index + 1}</span>
              <div>
                <div style={{ fontSize: '0.72rem', color: '#818cf8', fontWeight: 700, textTransform: 'uppercase', marginBottom: '4px' }}>
                  {question.type === 'mcq' ? 'Multiple choice' : question.type === 'fill' ? 'Fill in the blanks' : 'Written answer'}
                </div>
                <h4 style={{ color: '#fff', lineHeight: 1.45 }}>{question.prompt}</h4>
              </div>
            </div>

            {question.type === 'mcq' && (
              <div style={{ display: 'grid', gap: '8px' }}>
                {question.options.map(option => {
                  const selected = answers[question.id] === option;
                  const correct = submitted && normalize(option) === normalize(question.answer);
                  return (
                    <button key={option} type="button" onClick={() => setAnswer(question.id, option)} style={{ textAlign: 'left', padding: '12px 14px', borderRadius: 'var(--radius-md)', border: `1px solid ${correct ? '#10b981' : selected ? '#818cf8' : 'var(--border-subtle)'}`, background: correct ? 'rgba(16, 185, 129, 0.12)' : selected ? 'rgba(99, 102, 241, 0.12)' : 'rgba(255,255,255,0.025)', color: '#e2e8f0', cursor: submitted ? 'default' : 'pointer' }}>
                      {option}
                    </button>
                  );
                })}
              </div>
            )}

            {(question.type === 'fill' || question.type === 'written') && (
              question.type === 'written' ? (
                <textarea value={answers[question.id] || ''} onChange={event => setAnswer(question.id, event.target.value)} disabled={submitted} rows={5} placeholder="Write your answer here..." className="form-control" style={{ resize: 'vertical' }} />
              ) : (
                <input value={answers[question.id] || ''} onChange={event => setAnswer(question.id, event.target.value)} disabled={submitted} placeholder="Type the missing word or phrase" className="form-control" />
              )
            )}

            {submitted && (
              <div style={{ marginTop: '12px', fontSize: '0.82rem', color: result === true ? '#34d399' : result === false ? '#f87171' : '#38bdf8' }}>
                {result === true ? 'Correct' : result === false ? `Incorrect — Answer: ${question.answer}` : `Model answer: ${question.answer}`}
                {question.explanation && <div style={{ color: 'var(--text-secondary)', marginTop: '4px' }}>{question.explanation}</div>}
              </div>
            )}
          </div>
        );
      })}

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '20px' }}>
        <button type="button" className="btn btn-secondary" onClick={() => { setAnswers({}); setSubmitted(false); setTimeLeft(resource.durationSeconds || 20 * 60); }} disabled={questions.length === 0}>Restart Test</button>
        {!submitted && <button type="button" className="btn btn-primary" onClick={() => setSubmitted(true)} disabled={questions.length === 0}>Submit Test</button>}
      </div>
    </div>
  );
}

export default function ResourceViewerModal({ resource, onClose, onDownload }) {
  const [activeTab, setActiveTab] = useState('reader'); // 'reader' | 'details'
  const [selectedSectionIdx, setSelectedSectionIdx] = useState(0);
  const [copied, setCopied] = useState(false);

  if (!resource) return null;

  const sections = resource.contentPreview?.sections || [
    {
      heading: `Full Syllabus Overview: ${resource.subject}`,
      summary: `Comprehensive academic document for ${resource.semester}`,
      content: resource.description
    }
  ];

  const currentSection = sections[selectedSectionIdx] || sections[0];

  const handleCopyText = () => {
    const fullText = `=== ${resource.title} ===\nSubject: ${resource.subject} (${resource.department})\n\n${currentSection.heading}\n${currentSection.content}`;
    navigator.clipboard.writeText(fullText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    if (resource.pdfUrl) {
      window.open(resource.pdfUrl, '_blank');
      return;
    }
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;
    printWindow.document.write(`
      <html>
        <head>
          <title>${resource.title}</title>
          <style>
            body { font-family: sans-serif; padding: 40px; color: #111; line-height: 1.6; }
            h1 { font-size: 20px; border-bottom: 2px solid #333; padding-bottom: 8px; }
            .meta { color: #555; margin-bottom: 24px; font-size: 13px; }
            .section { margin-bottom: 30px; }
            pre { background: #f4f4f4; padding: 15px; border-radius: 6px; white-space: pre-wrap; font-family: monospace; font-size: 13px; }
          </style>
        </head>
        <body>
          <h1>${resource.title}</h1>
          <div class="meta">
            Author: ${resource.author.name} (${resource.author.rollNo}) | Dept: ${resource.department} - ${resource.semester} | Academic Year: ${resource.academicYear}
          </div>
          ${sections.map(s => `
            <div class="section">
              <h3>${s.heading}</h3>
              <p><em>${s.summary}</em></p>
              <pre>${s.content}</pre>
            </div>
          `).join('')}
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
  };

  return (
    <div className="resource-viewer-backdrop" style={{
      position: 'fixed',
      inset: 0,
      backgroundColor: 'rgba(5, 8, 16, 0.88)',
      backdropFilter: 'blur(12px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1200,
      padding: '20px'
    }}>
      <div className="glass-panel animate-fade-in resource-viewer-panel" style={{
        maxWidth: '1060px',
        width: '100%',
        height: '90vh',
        display: 'flex',
        flexDirection: 'column',
        border: '1px solid rgba(99, 102, 241, 0.4)',
        boxShadow: '0 25px 60px rgba(0, 0, 0, 0.8)',
        position: 'relative',
        borderRadius: 'var(--radius-xl)',
        overflow: 'hidden'
      }}>
        {/* TOP MODAL BAR */}
        <div className="resource-viewer-header" style={{
          padding: '16px 24px',
          background: 'rgba(15, 23, 42, 0.95)',
          borderBottom: '1px solid var(--border-subtle)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '16px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '10px',
              background: 'linear-gradient(135deg, #6366f1, #38bdf8)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              flexShrink: 0
            }}>
              <BookOpenCheck size={22} />
            </div>

            <div style={{ minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span 
                  className="badge badge-notes resource-viewer-type-badge"
                  style={{ 
                    padding: '2px 8px', 
                    fontSize: '0.72rem',
                    background: resource.pdfUrl ? 'rgba(239, 68, 68, 0.2)' : undefined,
                    color: resource.pdfUrl ? '#f87171' : undefined,
                    borderColor: resource.pdfUrl ? 'rgba(239, 68, 68, 0.4)' : undefined
                  }}
                >
                  {resource.pdfUrl ? 'PDF Document' : resource.resourceType}
                </span>
                <span className="resource-viewer-verification" style={{ fontSize: '0.78rem', color: resource.pdfUrl ? '#f87171' : '#10b981', display: 'flex', alignItems: 'center', gap: '4px', fontWeight: 600 }}>
                  <ShieldCheck size={13} /> {resource.pdfUrl ? 'Interactive PDF Reader' : 'Online Reader Verified'}
                </span>
              </div>
              <h2 className="resource-viewer-title" style={{
                fontSize: '1.18rem',
                color: '#fff',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                maxWidth: '540px'
              }}>
                {resource.title}
              </h2>
            </div>
          </div>

          {/* Quick Actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
            <button
              onClick={handleCopyText}
              className="btn btn-secondary"
              style={{ padding: '7px 12px', fontSize: '0.8rem' }}
              title="Copy current chapter notes to clipboard"
            >
              <Copy size={14} /> {copied ? 'Copied ✓' : 'Copy Text'}
            </button>

            <button
              onClick={handlePrint}
              className="btn btn-secondary"
              style={{ padding: '7px 12px', fontSize: '0.8rem' }}
              title="Print / Save as PDF"
            >
              <Printer size={14} /> Print / PDF
            </button>

            <button 
              onClick={() => onDownload(resource)} 
              className="btn btn-primary"
              style={{ padding: '7px 16px', fontSize: '0.82rem' }}
            >
              <Download size={14} /> Download ({resource.fileSize})
            </button>

            <button 
              onClick={onClose}
              style={{
                background: 'rgba(255, 255, 255, 0.08)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-muted)',
                width: '34px',
                height: '34px',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                marginLeft: '8px'
              }}
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* MAIN READER BODY (2-Column: Chapter Navigator + Document Reader) */}
        <div className="resource-viewer-body" style={{ display: 'flex', flex: 1, minHeight: 0, overflow: 'hidden' }}>
          {/* Left Column: Chapters / Units Sidebar */}
          <div className="resource-viewer-sidebar" style={{
            width: '280px',
            background: 'rgba(11, 15, 25, 0.7)',
            borderRight: '1px solid var(--border-subtle)',
            display: 'flex',
            flexDirection: 'column',
            flexShrink: 0
          }}>
            <div style={{ padding: '16px', borderBottom: '1px solid var(--border-subtle)' }}>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 700 }}>
                Table of Contents ({sections.length} Units)
              </div>
              <div style={{ fontSize: '0.78rem', color: '#94a3b8', marginTop: '4px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Clock size={12} /> {resource.contentPreview?.readTime || "15 min study time"}
              </div>
            </div>

            {/* Section tabs */}
            <div style={{ overflowY: 'auto', flex: 1, padding: '10px' }}>
              {sections.map((sec, idx) => (
                <div
                  key={idx}
                  className={`resource-viewer-section${selectedSectionIdx === idx ? ' is-active' : ''}`}
                  onClick={() => setSelectedSectionIdx(idx)}
                  style={{
                    padding: '12px 14px',
                    borderRadius: 'var(--radius-md)',
                    cursor: 'pointer',
                    marginBottom: '6px',
                    background: selectedSectionIdx === idx ? 'rgba(99, 102, 241, 0.2)' : 'transparent',
                    border: selectedSectionIdx === idx ? '1px solid rgba(99, 102, 241, 0.4)' : '1px solid transparent',
                    transition: 'all 0.15s ease'
                  }}
                >
                  <div className="resource-viewer-section-heading" style={{
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    color: selectedSectionIdx === idx ? '#818cf8' : '#e2e8f0',
                    lineHeight: 1.3,
                    marginBottom: '4px'
                  }}>
                    {sec.heading}
                  </div>
                  <div className="resource-viewer-section-summary" style={{
                    fontSize: '0.72rem',
                    color: 'var(--text-muted)',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis'
                  }}>
                    {sec.summary}
                  </div>
                </div>
              ))}
            </div>

            {/* Author Attribution Card */}
            <div className="resource-viewer-author" style={{ padding: '14px', borderTop: '1px solid var(--border-subtle)', background: 'rgba(15, 23, 42, 0.4)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div className="resource-viewer-author-avatar" style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #6366f1, #06b6d4)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '11px',
                  fontWeight: 700,
                  color: '#fff'
                }}>
                  {resource.author.name.charAt(0)}
                </div>
                <div>
                  <div style={{ fontSize: '0.8rem', fontWeight: 600, color: '#fff' }}>{resource.author.name}</div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{resource.author.rollNo} • {resource.department}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Full Interactive Online Study Sheet */}
          <div className="resource-viewer-content" style={{ flex: 1, overflowY: 'auto', padding: '32px 40px', background: 'rgba(11, 15, 25, 0.4)' }}>
            {/* Header info */}
            <div className="resource-viewer-content-heading" style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px',
              paddingBottom: '16px',
              borderBottom: '1px solid var(--border-subtle)',
              marginBottom: '24px'
            }}>
              <div>
                <span style={{ fontSize: '0.8rem', color: '#38bdf8', fontWeight: 600 }}>
                  Course Code: {resource.subject} • {resource.semester}
                </span>
                <h3 style={{ fontSize: '1.4rem', color: '#ffffff', marginTop: '4px' }}>
                  {currentSection.heading}
                </h3>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span className="badge badge-pyq" style={{ padding: '4px 10px' }}>
                  <Star size={13} fill="#f59e0b" color="#f59e0b" /> {resource.rating.toFixed(1)} / 5.0
                </span>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  Session {resource.academicYear}
                </span>
              </div>
            </div>

            {/* Quick Summary Pill */}
            <div className="resource-viewer-summary" style={{
              padding: '14px 18px',
              borderRadius: 'var(--radius-md)',
              background: 'rgba(99, 102, 241, 0.08)',
              border: '1px solid rgba(99, 102, 241, 0.25)',
              marginBottom: '24px',
              fontSize: '0.88rem',
              color: '#c7d2fe',
              display: 'flex',
              alignItems: 'flex-start',
              gap: '10px'
            }}>
              <Sparkles size={18} color="#818cf8" style={{ flexShrink: 0, marginTop: '2px' }} />
              <div>
                <strong>Chapter Focus: </strong>{currentSection.summary}
              </div>
            </div>

            {/* Mock test environment or regular resource viewer */}
            {resource.resourceType === 'Mock Tests' ? (
              <MockTestEnvironment resource={resource} />
            ) : resource.imageUrl ? (
              <div style={{ marginBottom: '24px' }}>
                {/* Full image display */}
                <div className="resource-viewer-image-frame" style={{
                  background: '#07090f',
                  borderRadius: 'var(--radius-lg)',
                  border: '1px solid rgba(99, 102, 241, 0.3)',
                  overflow: 'hidden',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  minHeight: '300px',
                  position: 'relative'
                }}>
                  <img
                    src={resource.imageUrl}
                    alt={resource.title}
                    style={{
                      maxWidth: '100%',
                      maxHeight: '520px',
                      objectFit: 'contain',
                      display: 'block',
                      borderRadius: '4px'
                    }}
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                  {/* Fallback if image fails */}
                  <div style={{ display: 'none', flexDirection: 'column', alignItems: 'center', gap: '12px', padding: '40px', color: 'var(--text-muted)' }}>
                    <FileText size={48} color="#64748b" />
                    <span>Image could not be loaded (session expired — re-upload to view again)</span>
                  </div>
                </div>

                {/* Image actions bar */}
                <div className="resource-viewer-image-actions" style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginTop: '12px',
                  padding: '10px 14px',
                  background: 'rgba(15, 23, 42, 0.5)',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-subtle)'
                }}>
                  <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    {resource.fileName} — {resource.fileSize}
                  </span>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <a
                      href={resource.imageUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-secondary"
                      style={{ fontSize: '0.8rem', padding: '6px 12px', textDecoration: 'none' }}
                    >
                      <ExternalLink size={14} /> Open Full Size
                    </a>
                    <button
                      onClick={() => onDownload(resource)}
                      className="btn btn-primary"
                      style={{ fontSize: '0.8rem', padding: '6px 12px' }}
                    >
                      <Download size={14} /> Download Image
                    </button>
                  </div>
                </div>

                {/* Description below image */}
                {currentSection.content && (
                  <div className="resource-viewer-image-description" style={{
                    marginTop: '20px',
                    background: '#0d1322',
                    borderRadius: 'var(--radius-md)',
                    padding: '16px 20px',
                    border: '1px solid rgba(255, 255, 255, 0.07)',
                    fontFamily: 'Consolas, Monaco, monospace',
                    fontSize: '0.87rem',
                    lineHeight: 1.7,
                    color: '#94a3b8',
                    whiteSpace: 'pre-wrap'
                  }}>
                    {currentSection.content}
                  </div>
                )}
              </div>
            ) : resource.pdfUrl ? (
              /* PDF Interactive Online Reader */
              <div style={{ marginBottom: '24px' }}>
                {/* PDF Toolbar */}
                <div className="resource-viewer-pdf-toolbar" style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '12px 16px',
                  background: 'rgba(239, 68, 68, 0.08)',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid rgba(239, 68, 68, 0.25)',
                  marginBottom: '14px',
                  flexWrap: 'wrap',
                  gap: '10px'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{
                      background: '#ef4444',
                      color: '#fff',
                      fontSize: '0.72rem',
                      fontWeight: 800,
                      padding: '3px 8px',
                      borderRadius: '4px'
                    }}>
                      PDF
                    </span>
                    <div>
                      <div style={{ fontSize: '0.86rem', color: '#f1f5f9', fontWeight: 600 }}>
                        {resource.fileName}
                      </div>
                      <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                        Interactive Browser PDF Viewer • {resource.fileSize}
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '8px' }}>
                    <a
                      href={resource.pdfUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-secondary"
                      style={{ fontSize: '0.8rem', padding: '6px 12px', textDecoration: 'none' }}
                    >
                      <ExternalLink size={14} /> Fullscreen / Tab
                    </a>
                    <button
                      onClick={() => onDownload(resource)}
                      className="btn btn-primary"
                      style={{ fontSize: '0.8rem', padding: '6px 12px' }}
                    >
                      <Download size={14} /> Download PDF
                    </button>
                  </div>
                </div>

                {/* PDF Viewport iframe */}
                <div className="resource-viewer-pdf-frame" style={{
                  background: '#1e293b',
                  borderRadius: 'var(--radius-lg)',
                  border: '1px solid rgba(239, 68, 68, 0.3)',
                  overflow: 'hidden',
                  height: '580px',
                  boxShadow: '0 10px 30px rgba(0, 0, 0, 0.6)',
                  position: 'relative'
                }}>
                  <iframe
                    src={`${resource.pdfUrl}#toolbar=1&navpanes=1`}
                    title={resource.title}
                    width="100%"
                    height="100%"
                    style={{ border: 'none', display: 'block', background: '#334155' }}
                  />
                </div>

                {/* Description below PDF */}
                {currentSection.content && (
                  <div className="resource-viewer-pdf-description" style={{
                    marginTop: '20px',
                    background: '#0d1322',
                    borderRadius: 'var(--radius-md)',
                    padding: '16px 20px',
                    border: '1px solid rgba(255, 255, 255, 0.07)',
                    fontFamily: 'Consolas, Monaco, monospace',
                    fontSize: '0.87rem',
                    lineHeight: 1.7,
                    color: '#94a3b8',
                    whiteSpace: 'pre-wrap'
                  }}>
                    {currentSection.content}
                  </div>
                )}
              </div>
            ) : (
              /* Text / Code Content Canvas */
              <div className="resource-viewer-text-content" style={{
                background: '#0d1322',
                borderRadius: 'var(--radius-lg)',
                padding: '24px',
                border: '1px solid rgba(255, 255, 255, 0.07)',
                boxShadow: 'inset 0 2px 10px rgba(0, 0, 0, 0.5)',
                marginBottom: '24px'
              }}>
                <div style={{
                  fontFamily: 'Consolas, Monaco, "Courier New", monospace',
                  fontSize: '0.92rem',
                  lineHeight: 1.7,
                  color: '#e2e8f0',
                  whiteSpace: 'pre-wrap',
                  wordBreak: 'break-word'
                }}>
                  {currentSection.content}
                </div>
              </div>
            )}

            {/* Video Link Launcher if resource type is Video */}
            {resource.resourceType === 'Video Links' && resource.fileName.startsWith('http') && (
              <div style={{
                marginTop: '24px',
                padding: '20px',
                borderRadius: 'var(--radius-md)',
                background: 'rgba(6, 182, 212, 0.1)',
                border: '1px solid rgba(6, 182, 212, 0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}>
                <div>
                  <h4 style={{ color: '#67e8f9', fontSize: '1rem', marginBottom: '4px' }}>Curated Video Playlist</h4>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.82rem' }}>
                    Access lectures matching this unit on YouTube / NPTEL
                  </p>
                </div>
                <a 
                  href={resource.fileName} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="btn btn-accent"
                  style={{ textDecoration: 'none' }}
                >
                  <ExternalLink size={15} /> Watch Online Video
                </a>
              </div>
            )}

            {/* Tags footer */}
            <div className="resource-viewer-tags" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '24px' }}>
              {resource.tags && resource.tags.map((tag, i) => (
                <span key={i} className="badge badge-syllabus">
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* BOTTOM STATUS FOOTER */}
        <div className="resource-viewer-footer" style={{
          padding: '12px 24px',
          background: 'rgba(15, 23, 42, 0.95)',
          borderTop: '1px solid var(--border-subtle)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontSize: '0.8rem',
          color: 'var(--text-muted)'
        }}>
          <div>
            Viewing section {selectedSectionIdx + 1} of {sections.length} • {resource.fileName}
          </div>
          <div style={{ display: 'flex', gap: '16px' }}>
            <span>Verified University Syllabus Regulations</span>
            <span>•</span>
            <span style={{ color: '#10b981' }}>Safe Online Preview</span>
          </div>
        </div>
      </div>
    </div>
  );
}
