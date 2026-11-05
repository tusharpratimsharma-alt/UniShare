import React, { useState, useRef } from 'react';
import { 
  UploadCloud, 
  FileText, 
  CheckCircle2, 
  AlertCircle, 
  File, 
  X, 
  Sparkles, 
  Info, 
  ArrowLeft,
  Link as LinkIcon,
  HelpCircle
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { DEPARTMENTS, SEMESTERS, RESOURCE_TYPES, ACADEMIC_YEARS } from '../mockData';

export default function UploadModule({ currentUser, onUploadSuccess, onCancel }) {
  const [formData, setFormData] = useState({
    title: '',
    department: currentUser?.department || DEPARTMENTS[0],
    semester: currentUser?.semester || SEMESTERS[4],
    subject: '',
    academicYear: ACADEMIC_YEARS[1],
    resourceType: RESOURCE_TYPES[0],
    description: '',
    tags: '',
    videoLinkUrl: ''
  });

  const [attachedFile, setAttachedFile] = useState(null);
  const [fileError, setFileError] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [validationSuccess, setValidationSuccess] = useState(false);
  const fileInputRef = useRef(null);

  // File validation constraints: PDF, DOC, DOCX, PPT, PPTX, ZIP, PNG, JPG; Max 25MB
  const ALLOWED_EXTENSIONS = ['pdf', 'doc', 'docx', 'ppt', 'pptx', 'zip', 'png', 'jpg', 'jpeg'];
  const MAX_FILE_SIZE_MB = 25;

  const validateAndSetFile = (file) => {
    setFileError('');
    setValidationSuccess(false);

    if (!file) return;

    const extension = file.name.split('.').pop().toLowerCase();
    const sizeInMB = file.size / (1024 * 1024);

    if (!ALLOWED_EXTENSIONS.includes(extension)) {
      setFileError(`Invalid file format (.${extension}). Only PDF, Word Docs, PPT, ZIP, or Images are accepted.`);
      return;
    }

    if (sizeInMB > MAX_FILE_SIZE_MB) {
      setFileError(`File size (${sizeInMB.toFixed(1)} MB) exceeds the maximum allowed limit of ${MAX_FILE_SIZE_MB} MB.`);
      return;
    }

    setAttachedFile({
      name: file.name,
      size: sizeInMB < 1 ? `${(file.size / 1024).toFixed(0)} KB` : `${sizeInMB.toFixed(1)} MB`,
      type: extension,
      rawFile: file
    });
    setValidationSuccess(true);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndSetFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileInputChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      validateAndSetFile(e.target.files[0]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      alert('Please enter a descriptive title for your study resource.');
      return;
    }

    if (!formData.subject.trim()) {
      alert('Please specify the subject/course name.');
      return;
    }

    if (formData.resourceType === 'Video Links') {
      if (!formData.videoLinkUrl.trim()) {
        alert('Please provide a valid lecture or playlist URL.');
        return;
      }
    } else {
      if (!attachedFile) {
        setFileError('Please select or drag a study material file to upload.');
        return;
      }
    }

    setIsSubmitting(true);

    // Simulate virus scan, indexing, and server upload
    setTimeout(() => {
      const splitTags = formData.tags
        ? formData.tags.split(',').map(t => t.trim()).filter(Boolean)
        : [formData.subject, formData.resourceType];

      const IMAGE_EXTS = ['png', 'jpg', 'jpeg'];
      const isImage = attachedFile && IMAGE_EXTS.includes(attachedFile.type.toLowerCase());
      const isPdf = attachedFile && attachedFile.type.toLowerCase() === 'pdf';
      // Create persistent object URLs so viewer and download work
      const imageUrl = isImage ? URL.createObjectURL(attachedFile.rawFile) : null;
      const pdfUrl = isPdf ? URL.createObjectURL(attachedFile.rawFile) : null;

      const newResource = {
        id: `res-${Date.now()}`,
        title: formData.title,
        department: formData.department,
        semester: formData.semester,
        subject: formData.subject,
        academicYear: formData.academicYear,
        resourceType: formData.resourceType,
        author: {
          name: currentUser?.name || 'Anonymous Peer',
          rollNo: currentUser?.rollNo || 'STU001',
          department: currentUser?.department || formData.department,
          semester: currentUser?.semester || formData.semester
        },
        uploadDate: new Date().toISOString().split('T')[0],
        fileName: formData.resourceType === 'Video Links' ? formData.videoLinkUrl : attachedFile.name,
        fileSize: formData.resourceType === 'Video Links' ? 'Video/Playlist Link' : attachedFile.size,
        fileType: formData.resourceType === 'Video Links' ? 'link' : attachedFile.type,
        tags: splitTags,
        description: formData.description || `Study material shared for ${formData.subject} (${formData.semester}).`,
        imageUrl: imageUrl,
        pdfUrl: pdfUrl,
        uploadedFile: attachedFile?.rawFile || null,
        downloads: 0,
        rating: 5.0,
        ratingCount: 1,
        isTopRanked: false,
        ratings: [
          {
            id: `r-${Date.now()}`,
            userName: currentUser?.name || 'Uploader',
            rollNo: currentUser?.rollNo || 'STU001',
            rating: 5,
            comment: 'Uploaded the complete verified notes.',
            date: new Date().toISOString().split('T')[0]
          }
        ],
        reported: false,
        contentPreview: {
          totalPages: isPdf ? 'Multi-page PDF Document' : 1,
          readTime: isImage ? 'Image / Diagram' : (isPdf ? 'Interactive PDF Document' : '10 min read'),
          sections: [
            {
              heading: `${formData.subject} — ${formData.resourceType}`,
              summary: isImage
                ? `Uploaded image: ${attachedFile?.name || 'diagram'} — click to view full size`
                : (isPdf
                  ? `Uploaded PDF: ${attachedFile?.name || 'document.pdf'} — view online or download`
                  : `Contributed by ${currentUser?.name || 'Anonymous'} for ${formData.semester}`),
              content: formData.description ||
                (isImage
                  ? `Image study material uploaded for ${formData.subject} (${formData.semester}, ${formData.academicYear}).\n\nFile: ${attachedFile?.name}\nType: ${formData.resourceType}\nDepartment: ${formData.department}\n\n` +
                    (splitTags.length ? `Key Topics: ${splitTags.join(', ')}` : '')
                  : isPdf
                  ? `PDF Document uploaded for ${formData.subject} (${formData.semester}, ${formData.academicYear}).\n\nFile: ${attachedFile?.name} (${attachedFile?.size})\nType: ${formData.resourceType}\nDepartment: ${formData.department}\n\n` +
                    (splitTags.length ? `Key Topics: ${splitTags.join(', ')}` : '')
                  : `Study material shared for ${formData.subject} (${formData.semester}, ${formData.academicYear}).\n\n` +
                    `Type: ${formData.resourceType}\nDepartment: ${formData.department}\n\n` +
                    (splitTags.length ? `Key Topics: ${splitTags.join(', ')}` : ''))
            }
          ]
        }
      };

      // Trigger celebratory confetti
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 }
      });

      setIsSubmitting(false);
      onUploadSuccess(newResource);
    }, 1200);
  };

  return (
    <div className="glass-panel animate-fade-in" style={{ padding: '36px', maxWidth: '850px', margin: '0 auto 60px' }}>
      {/* Top Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button 
            type="button" 
            onClick={onCancel}
            className="btn btn-ghost"
            style={{ padding: '8px' }}
            title="Go back"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h2 style={{ fontSize: '1.6rem' }}>Contribute Study Material</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              Upload authentic lecture notes, solved PYQs, syllabus copies, or mock papers
            </p>
          </div>
        </div>

        <div className="badge badge-notes" style={{ padding: '6px 14px' }}>
          <Sparkles size={14} /> +30 Campus Reputation
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        {/* Core Categorization Row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px' }}>
          {/* Department */}
          <div className="form-group">
            <label className="form-label">Department / Branch *</label>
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

          {/* Semester */}
          <div className="form-group">
            <label className="form-label">Semester *</label>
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

          {/* Resource Type */}
          <div className="form-group">
            <label className="form-label">Resource Type *</label>
            <select 
              className="form-control"
              value={formData.resourceType}
              onChange={(e) => setFormData({...formData, resourceType: e.target.value})}
            >
              {RESOURCE_TYPES.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>

          {/* Academic Year */}
          <div className="form-group">
            <label className="form-label">Academic Year *</label>
            <select 
              className="form-control"
              value={formData.academicYear}
              onChange={(e) => setFormData({...formData, academicYear: e.target.value})}
            >
              {ACADEMIC_YEARS.map(yr => (
                <option key={yr} value={yr}>{yr}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Title & Subject */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '16px', marginTop: '4px' }}>
          <div className="form-group">
            <label className="form-label">Resource Title *</label>
            <input 
              type="text" 
              className="form-control"
              placeholder="e.g. Operating Systems Unit 1-5 Handwritten Exam Guide"
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Subject / Course Name *</label>
            <input 
              type="text" 
              className="form-control"
              placeholder="e.g. Operating Systems"
              value={formData.subject}
              onChange={(e) => setFormData({...formData, subject: e.target.value})}
              required
            />
          </div>
        </div>

        {/* Video Link Input OR Dropzone based on Resource Type */}
        {formData.resourceType === 'Video Links' ? (
          <div className="form-group" style={{ marginTop: '8px' }}>
            <label className="form-label">Lecture Video / Playlist URL *</label>
            <div style={{ display: 'flex', gap: '8px' }}>
              <input 
                type="url" 
                className="form-control"
                placeholder="https://youtube.com/playlist?list=... or NPTEL link"
                value={formData.videoLinkUrl}
                onChange={(e) => setFormData({...formData, videoLinkUrl: e.target.value})}
                required
              />
            </div>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px' }}>
              Share high quality lecture playlists, unit crash courses, or problem-solving walkthroughs.
            </p>
          </div>
        ) : (
          <div style={{ marginTop: '12px', marginBottom: '20px' }}>
            <label className="form-label" style={{ marginBottom: '8px', display: 'block' }}>
              File Attachment * (Automated Type & Size Validation)
            </label>

            {/* Dropzone container */}
            <div 
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current && fileInputRef.current.click()}
              style={{
                border: `2px dashed ${isDragging ? 'var(--primary)' : 'rgba(99, 102, 241, 0.4)'}`,
                backgroundColor: isDragging ? 'rgba(99, 102, 241, 0.1)' : 'rgba(15, 23, 42, 0.6)',
                borderRadius: 'var(--radius-lg)',
                padding: '36px 20px',
                textAlign: 'center',
                cursor: 'pointer',
                transition: 'all var(--transition-fast)'
              }}
            >
              <input 
                type="file" 
                ref={fileInputRef}
                onChange={handleFileInputChange}
                accept=".pdf,.doc,.docx,.ppt,.pptx,.zip,.png,.jpg,.jpeg"
                style={{ display: 'none' }}
              />

              <div style={{
                width: '56px',
                height: '56px',
                borderRadius: '50%',
                background: 'rgba(99, 102, 241, 0.15)',
                color: '#818cf8',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '12px'
              }}>
                <UploadCloud size={28} />
              </div>

              <h4 style={{ fontSize: '1.1rem', marginBottom: '6px' }}>
                Drag & drop your study file here, or <span style={{ color: 'var(--primary)', textDecoration: 'underline' }}>browse</span>
              </h4>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                Accepted Formats: PDF, DOC, DOCX, PPT, PPTX, ZIP, JPG (Max limit: 25 MB)
              </p>
            </div>

            {/* File Error Notification */}
            {fileError && (
              <div style={{
                marginTop: '12px',
                padding: '12px 16px',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'rgba(239, 68, 68, 0.15)',
                border: '1px solid rgba(239, 68, 68, 0.3)',
                color: '#fca5a5',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                fontSize: '0.88rem'
              }}>
                <AlertCircle size={18} />
                <span>{fileError}</span>
              </div>
            )}

            {/* Attached File Card */}
            {attachedFile && !fileError && (
              <div style={{
                marginTop: '12px',
                padding: '12px 18px',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'rgba(16, 185, 129, 0.1)',
                border: '1px solid rgba(16, 185, 129, 0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <FileText size={22} color="#34d399" />
                  <div>
                    <div style={{ fontSize: '0.92rem', fontWeight: 600, color: '#e2e8f0' }}>{attachedFile.name}</div>
                    <div style={{ fontSize: '0.78rem', color: '#94a3b8' }}>
                      Size: {attachedFile.size} • Type: {attachedFile.type.toUpperCase()} • <span style={{ color: '#34d399' }}>Passed Validation Check ✓</span>
                    </div>
                  </div>
                </div>

                <button 
                  type="button" 
                  onClick={(e) => {
                    e.stopPropagation();
                    setAttachedFile(null);
                    setValidationSuccess(false);
                  }}
                  className="btn btn-ghost"
                  style={{ padding: '6px' }}
                >
                  <X size={18} color="#94a3b8" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* Tags and Description */}
        <div className="form-group">
          <label className="form-label">Key Topic Tags (Comma separated)</label>
          <input 
            type="text" 
            className="form-control"
            placeholder="e.g. Unit 3, Semaphores, Solved Midsem 2024, High Yield"
            value={formData.tags}
            onChange={(e) => setFormData({...formData, tags: e.target.value})}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Resource Description / What's inside?</label>
          <textarea 
            className="form-control"
            rows="3"
            placeholder="Help classmates know what chapters or question types this document covers..."
            value={formData.description}
            onChange={(e) => setFormData({...formData, description: e.target.value})}
          />
        </div>

        {/* Uploader Attribution Details */}
        <div style={{
          background: 'rgba(15, 23, 42, 0.5)',
          padding: '14px 18px',
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--border-subtle)',
          marginBottom: '24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontSize: '0.85rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)' }}>
            <Info size={16} />
            <span>Publishing as: <strong style={{ color: '#fff' }}>{currentUser ? `${currentUser.name} (${currentUser.rollNo})` : 'Student (Anonymous)'}</strong></span>
          </div>
          <span style={{ color: '#10b981', fontWeight: 600 }}>Peer Honor Code Verified</span>
        </div>

        {/* Submit Actions */}
        <div style={{ display: 'flex', gap: '14px', justifyContent: 'flex-end' }}>
          <button 
            type="button" 
            onClick={onCancel}
            className="btn btn-secondary"
            disabled={isSubmitting}
          >
            Cancel
          </button>

          <button 
            type="submit" 
            className="btn btn-primary"
            style={{ minWidth: '180px' }}
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>Uploading & Validating...</>
            ) : (
              <>Publish to Repository</>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
