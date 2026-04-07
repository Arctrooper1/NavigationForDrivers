import React, { useState } from 'react';
import { Search, Send, MapPin } from 'lucide-react';

const DUMMY_CHATS = [
  { id: 1, name: 'Night Runners Club', lastMsg: 'Meet at the vista point at 10.', time: '10:42 PM', unread: 3, avatarColor: '#0ea5e9' },
  { id: 2, name: 'Alex M.', lastMsg: 'Your pace on the canyon was insane.', time: 'Yesterday', unread: 0, avatarColor: '#84cc16' },
  { id: 3, name: 'Sarah J.', lastMsg: 'Shared a route: Coastal Highway', time: 'Mon', unread: 0, avatarColor: '#f43f5e' },
  { id: 4, name: 'Weekend Drivers', lastMsg: 'Who is bringing the radios?', time: 'Sun', unread: 0, avatarColor: '#a855f7' }
];

export default function Messages() {
  const [activeChat, setActiveChat] = useState(null);

  if (activeChat) {
    return (
      <div className="animate-fade-in" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
        <header className="glass" style={{ padding: '20px', borderBottom: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', gap: '15px' }}>
          <button 
            onClick={() => setActiveChat(null)}
            style={{ background: 'none', border: 'none', color: 'var(--accent-color)', fontSize: '1rem', cursor: 'pointer', fontWeight: 600 }}
          >
            Back
          </button>
          <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: activeChat.avatarColor, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 'bold' }}>
            {activeChat.name.charAt(0)}
          </div>
          <div>
            <h2 style={{ fontSize: '1.2rem', margin: 0 }}>{activeChat.name}</h2>
            <span style={{ fontSize: '0.8rem', color: 'var(--accent-color)' }}>Online</span>
          </div>
        </header>

        <div style={{ flex: 1, padding: '20px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {/* Mock messages */}
          <div style={{ alignSelf: 'flex-start', maxWidth: '75%' }}>
            <div style={{ backgroundColor: 'var(--bg-surface-elevated)', padding: '12px 16px', borderRadius: '20px 20px 20px 4px', color: 'var(--text-primary)' }}>
              Are you joining the run tonight?
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '4px', marginLeft: '8px' }}>9:24 PM</div>
          </div>
          
          <div style={{ alignSelf: 'flex-end', maxWidth: '75%' }}>
            <div style={{ backgroundColor: 'var(--accent-color)', padding: '12px 16px', borderRadius: '20px 20px 4px 20px', color: '#fff' }}>
              Yeah, I'm already on the way.
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '4px', marginRight: '8px', textAlign: 'right' }}>9:30 PM</div>
          </div>
          
          <div style={{ alignSelf: 'flex-start', maxWidth: '85%' }}>
            <div className="modern-shadow" style={{ backgroundColor: 'var(--bg-surface-elevated)', padding: '12px', borderRadius: '20px 20px 20px 4px', border: '1px solid var(--border-color)', display: 'flex', gap: '12px', alignItems: 'center' }}>
              <div style={{ padding: '8px', borderRadius: '12px', backgroundColor: 'rgba(14, 165, 233, 0.1)', color: 'var(--accent-color)' }}>
                <MapPin size={24} />
              </div>
              <div>
                <dt style={{ margin: 0, fontWeight: 600, fontSize: '0.95rem' }}>Shared Location</dt>
                <dd style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Click to view route</dd>
              </div>
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '4px', marginLeft: '8px' }}>{activeChat.time}</div>
          </div>
        </div>

        <div className="glass" style={{ padding: '16px 20px', borderTop: '1px solid var(--border-color)', display: 'flex', gap: '12px', alignItems: 'center' }}>
          <input 
            type="text" 
            placeholder="Message..." 
            style={{ flex: 1, padding: '12px 20px', borderRadius: '30px', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-surface)', color: 'var(--text-primary)', outline: 'none' }}
          />
          <button style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: 'var(--accent-color)', border: 'none', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
            <Send size={20} style={{ transform: 'translateX(2px)' }} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in" style={{ padding: '20px', display: 'flex', flexDirection: 'column', height: '100%' }}>
      <header style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '1.75rem', fontWeight: 700, margin: 0 }}>Messages</h1>
      </header>

      <div style={{ position: 'relative', marginBottom: '24px' }}>
        <Search size={20} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
        <input 
          type="text" 
          placeholder="Search crews and drivers..." 
          style={{ width: '100%', padding: '14px 14px 14px 48px', borderRadius: '16px', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-surface)', color: 'var(--text-primary)', fontSize: '1rem', outline: 'none' }}
        />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', flex: 1, overflowY: 'auto', paddingBottom: '20px' }}>
        {DUMMY_CHATS.map((chat) => (
          <div 
            key={chat.id} 
            onClick={() => setActiveChat(chat)}
            className="glass modern-shadow" 
            style={{ padding: '16px', borderRadius: '20px', display: 'flex', gap: '16px', alignItems: 'center', cursor: 'pointer', transition: 'transform 0.2s', border: '1px solid transparent' }}
            onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--border-color)'}
            onMouseLeave={(e) => e.currentTarget.style.borderColor = 'transparent'}
          >
             <div style={{ width: '56px', height: '56px', borderRadius: '50%', backgroundColor: chat.avatarColor, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '1.25rem', fontWeight: 700, flexShrink: 0 }}>
              {chat.name.charAt(0)}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '4px' }}>
                <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{chat.name}</h3>
                <span style={{ fontSize: '0.8rem', color: chat.unread > 0 ? 'var(--accent-color)' : 'var(--text-secondary)', fontWeight: chat.unread > 0 ? 600 : 400 }}>{chat.time}</span>
              </div>
              <p style={{ margin: 0, fontSize: '0.9rem', color: chat.unread > 0 ? 'var(--text-primary)' : 'var(--text-secondary)', fontWeight: chat.unread > 0 ? 500 : 400, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {chat.lastMsg}
              </p>
            </div>
            {chat.unread > 0 && (
              <div style={{ width: '24px', height: '24px', borderRadius: '50%', backgroundColor: 'var(--accent-color)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: 700 }}>
                {chat.unread}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
