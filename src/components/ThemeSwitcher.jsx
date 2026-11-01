import React, { useState, useEffect, useRef } from 'react';
import { Sun, Moon, Monitor, Check } from 'lucide-react';

export default function ThemeSwitcher({ onThemeChange, showToast }) {
  // Themes: 'default' | 'white' | 'dark'
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('unishare-theme') || 'default';
  });
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Apply theme to document element
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('unishare-theme', theme);
    if (onThemeChange) onThemeChange(theme);
  }, [theme]);

  // Close dropdown on outside click
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const handleSelectTheme = (newTheme) => {
    setTheme(newTheme);
    setIsOpen(false);
    const names = {
      default: 'Default (Midnight Blue)',
      white: 'White (Light Mode)',
      dark: 'Dark (Deep Obsidian)'
    };
    if (showToast) {
      showToast(`Theme changed to ${names[newTheme]}`, 'info');
    }
  };

  // Quick 1-click cycling
  const handleQuickCycle = (e) => {
    e.stopPropagation();
    const cycle = {
      default: 'white',
      white: 'dark',
      dark: 'default'
    };
    handleSelectTheme(cycle[theme] || 'default');
  };

  const getThemeIcon = (t, size = 16) => {
    switch (t) {
      case 'white':
        return <Sun size={size} color="#f59e0b" />;
      case 'dark':
        return <Moon size={size} color="#a5b4fc" />;
      default:
        return <Monitor size={size} color="#38bdf8" />;
    }
  };

  const getThemeLabel = (t) => {
    switch (t) {
      case 'white': return 'White';
      case 'dark': return 'Dark';
      default: return 'Default';
    }
  };

  return (
    <div ref={dropdownRef} style={{ position: 'relative', display: 'inline-block' }}>
      {/* Top Corner Icon Button */}
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          title={`Active Theme: ${getThemeLabel(theme)}. Click to switch between Dark, White, and Default.`}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            padding: '7px 11px',
            borderRadius: 'var(--radius-md)',
            background: 'var(--bg-glass)',
            border: '1px solid var(--border-subtle)',
            color: 'var(--text-main)',
            cursor: 'pointer',
            fontSize: '0.82rem',
            fontWeight: 600,
            transition: 'all 0.2s ease',
            boxShadow: 'var(--shadow-sm)'
          }}
          onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(99, 102, 241, 0.4)'}
          onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border-subtle)'}
        >
          {getThemeIcon(theme, 16)}
          <span style={{ fontSize: '0.78rem', textTransform: 'capitalize' }}>
            {getThemeLabel(theme)}
          </span>
        </button>
      </div>

      {/* Popover Selection Menu */}
      {isOpen && (
        <div 
          className="glass-panel animate-fade-in"
          style={{
            position: 'absolute',
            top: 'calc(100% + 8px)',
            right: 0,
            width: '185px',
            padding: '6px',
            borderRadius: 'var(--radius-md)',
            zIndex: 1000,
            boxShadow: 'var(--shadow-lg)',
            border: '1px solid var(--border-highlight)'
          }}
        >
          <div style={{
            fontSize: '0.72rem',
            color: 'var(--text-muted)',
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            padding: '6px 10px',
            borderBottom: '1px solid var(--border-subtle)',
            marginBottom: '4px'
          }}>
            Select Theme
          </div>

          {/* Theme Option 1: Default */}
          <button
            type="button"
            onClick={() => handleSelectTheme('default')}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '8px 10px',
              borderRadius: '6px',
              border: 'none',
              background: theme === 'default' ? 'rgba(99, 102, 241, 0.2)' : 'transparent',
              color: theme === 'default' ? '#818cf8' : 'var(--text-main)',
              cursor: 'pointer',
              fontSize: '0.84rem',
              fontWeight: theme === 'default' ? 700 : 500,
              textAlign: 'left',
              transition: 'all 0.15s ease'
            }}
            onMouseEnter={e => {
              if (theme !== 'default') e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
            }}
            onMouseLeave={e => {
              if (theme !== 'default') e.currentTarget.style.background = 'transparent';
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Monitor size={15} color="#38bdf8" />
              <span>Default (Brand)</span>
            </div>
            {theme === 'default' && <Check size={14} color="#818cf8" />}
          </button>

          {/* Theme Option 2: White */}
          <button
            type="button"
            onClick={() => handleSelectTheme('white')}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '8px 10px',
              borderRadius: '6px',
              border: 'none',
              background: theme === 'white' ? 'rgba(245, 158, 11, 0.2)' : 'transparent',
              color: theme === 'white' ? '#f59e0b' : 'var(--text-main)',
              cursor: 'pointer',
              fontSize: '0.84rem',
              fontWeight: theme === 'white' ? 700 : 500,
              textAlign: 'left',
              transition: 'all 0.15s ease'
            }}
            onMouseEnter={e => {
              if (theme !== 'white') e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
            }}
            onMouseLeave={e => {
              if (theme !== 'white') e.currentTarget.style.background = 'transparent';
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Sun size={15} color="#f59e0b" />
              <span>White (Light)</span>
            </div>
            {theme === 'white' && <Check size={14} color="#f59e0b" />}
          </button>

          {/* Theme Option 3: Dark */}
          <button
            type="button"
            onClick={() => handleSelectTheme('dark')}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '8px 10px',
              borderRadius: '6px',
              border: 'none',
              background: theme === 'dark' ? 'rgba(99, 102, 241, 0.2)' : 'transparent',
              color: theme === 'dark' ? '#818cf8' : 'var(--text-main)',
              cursor: 'pointer',
              fontSize: '0.84rem',
              fontWeight: theme === 'dark' ? 700 : 500,
              textAlign: 'left',
              transition: 'all 0.15s ease'
            }}
            onMouseEnter={e => {
              if (theme !== 'dark') e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
            }}
            onMouseLeave={e => {
              if (theme !== 'dark') e.currentTarget.style.background = 'transparent';
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Moon size={15} color="#a5b4fc" />
              <span>Dark (Obsidian)</span>
            </div>
            {theme === 'dark' && <Check size={14} color="#818cf8" />}
          </button>
        </div>
      )}
    </div>
  );
}
