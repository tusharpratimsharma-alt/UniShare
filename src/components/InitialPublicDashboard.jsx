import React, { useState } from 'react';
import { ArrowRight, GraduationCap, Lock, Search, ShieldCheck } from 'lucide-react';

const resourceCategories = [
  { label: 'All', value: 'All' },
  { label: 'Notes', value: 'Notes' },
  { label: 'PYQs', value: 'Previous Year Question Papers (PYQs)' },
  { label: 'Syllabus', value: 'Syllabus' },
  { label: 'Videos', value: 'Video Links' },
  { label: 'Mock tests', value: 'Mock Tests' }
];

export default function InitialPublicDashboard({
  resources,
  onOpenAuth,
  onExploreCatalog,
  onViewSampleResource
}) {
  const [activeCategory, setActiveCategory] = useState('All');

  const showcaseResources = resources
    .filter(resource => activeCategory === 'All' || resource.resourceType === activeCategory)
    .slice(0, 4);

  return (
    <div className="animate-fade-in public-home" style={{ paddingBottom: '48px' }}>
      <section
        className="hero-banner public-hero"
        style={{
          borderRadius: '16px',
          background: '#111827',
          border: '1px solid rgba(148, 163, 184, 0.14)',
          padding: '42px',
          marginBottom: '36px'
        }}
      >
        <div className="landing-hero-copy" style={{ maxWidth: '720px' }}>
          <h1 style={{
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: 800,
            lineHeight: 1.15,
            color: '#fff',
            marginBottom: '12px'
          }}>
            Study resources, shared by students.
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', marginBottom: '22px' }}>
            Find notes, past papers, and course materials.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            <button
              onClick={() => onOpenAuth('signup', 'Create your student account.')}
              className="btn btn-primary"
            >
              <GraduationCap size={17} /> Sign up
            </button>
            <button
              onClick={() => onOpenAuth('signin', 'Sign in to your account.')}
              className="btn btn-secondary"
            >
              Sign in
            </button>
            <button onClick={onExploreCatalog} className="btn btn-ghost">
              <Search size={16} /> Browse resources <ArrowRight size={16} />
            </button>
            <button
              onClick={() => onOpenAuth('admin', 'Administrator sign-in required.')}
              className="btn btn-ghost"
              style={{ color: '#f87171' }}
            >
              <ShieldCheck size={15} /> Admin
            </button>
          </div>
        </div>
        <div className="landing-hero-art" aria-hidden="true">
          <div className="landing-art-sun" />
          <div className="landing-art-card landing-art-card-back">
            <span>SHARED NOTES</span>
            <div className="landing-art-lines"><i /><i /><i /></div>
          </div>
          <div className="landing-art-card landing-art-card-front">
            <span>YOUR NEXT STUDY SESSION</span>
            <strong>Learn<br />together.</strong>
            <div className="landing-art-subjects">
              <i>PHYSICS</i><i>MATHEMATICS</i><i>BIOLOGY</i>
            </div>
          </div>
          <span className="landing-art-spark landing-art-spark-one">✳</span>
          <span className="landing-art-spark landing-art-spark-two">✳</span>
        </div>
      </section>

      <section aria-labelledby="resource-preview-heading">
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          flexWrap: 'wrap',
          marginBottom: '16px'
        }}>
          <h2 id="resource-preview-heading" style={{ fontSize: '1.5rem' }}>
            Resource preview
          </h2>
          <button onClick={onExploreCatalog} className="btn btn-ghost">
            Browse all <ArrowRight size={15} />
          </button>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '16px' }}>
          {resourceCategories.map(category => {
            const isActive = activeCategory === category.value;
            return (
              <button
                key={category.value}
                type="button"
                onClick={() => setActiveCategory(category.value)}
                className="btn"
                aria-pressed={isActive}
                style={{
                  padding: '7px 12px',
                  borderColor: isActive ? '#818cf8' : 'var(--border-subtle)',
                  background: isActive ? 'rgba(99, 102, 241, 0.18)' : 'var(--bg-card)',
                  color: isActive ? '#c7d2fe' : 'var(--text-secondary)'
                }}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {showcaseResources.length === 0 ? (
          <p style={{ color: 'var(--text-secondary)', padding: '20px 0' }}>
            No resources in this category yet.
          </p>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
            gap: '14px'
          }}>
            {showcaseResources.map(resource => (
              <article
                key={resource.id}
                className="glass-card"
                style={{ padding: '18px', display: 'flex', flexDirection: 'column', gap: '10px' }}
              >
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  {resource.subject} · {resource.semester}
                </div>
                <h3 style={{ fontSize: '1.05rem', lineHeight: 1.4 }}>
                  {resource.title}
                </h3>
                <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                  <span className="badge badge-notes">{resource.resourceType}</span>
                  <button
                    onClick={() => onViewSampleResource(resource)}
                    className="btn btn-secondary"
                    style={{ fontSize: '0.8rem', padding: '6px 10px' }}
                  >
                    <Lock size={13} /> Sign in to view
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
