import React from 'react';
import { Bell, CheckCheck } from 'lucide-react';

export default function NotificationsPage({ notifications, onMarkRead, onMarkAllRead }) {
  const unreadCount = notifications.filter(item => item.unread).length;

  return (
    <div className="animate-fade-in" style={{ maxWidth: '900px', margin: '0 auto', paddingBottom: '40px' }}>
      <div className="glass-panel" style={{ padding: '30px', marginBottom: '20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: '#818cf8', marginBottom: '10px' }}>
              <Bell size={18} />
              <span style={{ fontSize: '0.78rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em' }}>Activity Center</span>
            </div>
            <h1 style={{ fontSize: '2rem' }}>Notifications</h1>
            <p style={{ color: 'var(--text-secondary)', marginTop: '6px' }}>
              {unreadCount > 0
                ? `${unreadCount} unread update${unreadCount === 1 ? '' : 's'}`
                : 'You are all caught up'}
            </p>
          </div>
          <button type="button" className="btn btn-secondary" onClick={onMarkAllRead} disabled={unreadCount === 0}>
            <CheckCheck size={16} /> Mark all as read
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gap: '10px' }}>
        {notifications.map(item => {
          const Icon = item.icon;
          return (
            <button key={item.id} type="button" onClick={() => onMarkRead(item.id)} className="glass-card" style={{
              width: '100%', border: '1px solid var(--border-subtle)', color: 'inherit', textAlign: 'left',
              padding: '18px', cursor: 'pointer', display: 'flex', gap: '14px', alignItems: 'flex-start',
              background: item.unread ? 'rgba(99, 102, 241, 0.09)' : 'var(--bg-card)',
              position: 'relative'
            }}>
              <div style={{
                width: '44px', height: '44px', borderRadius: '12px', flexShrink: 0,
                background: `${item.color}18`, border: `1px solid ${item.color}55`,
                display: 'flex', alignItems: 'center', justifyContent: 'center', color: item.color
              }}>
                <Icon size={20} />
              </div>
              <div style={{ minWidth: 0, flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', alignItems: 'center' }}>
                  <h3 style={{ fontSize: '0.96rem' }}>{item.title}</h3>
                  {item.unread && <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#818cf8', flexShrink: 0 }} />}
                </div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.86rem', marginTop: '4px' }}>{item.text}</p>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem', display: 'block', marginTop: '8px' }}>{item.time}</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
