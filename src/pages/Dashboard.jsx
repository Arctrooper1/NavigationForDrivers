import React from 'react';
import { Activity, Zap, Route, Calendar } from 'lucide-react';

export default function Dashboard() {
  return (
    <div className="animate-fade-in" style={{ padding: '20px', paddingBottom: '30px' }}>
      <header style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 700, margin: 0 }}>Driver Profile</h1>
          <p style={{ color: 'var(--text-secondary)', margin: '4px 0 0 0', fontSize: '0.9rem' }}>
            Ready for your next run?
          </p>
        </div>
        <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--accent-color), var(--accent-hover))', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 'bold', fontSize: '1.2rem', boxShadow: '0 4px 15px rgba(0,0,0,0.2)' }}>
          ME
        </div>
      </header>

      {/* Stats Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '30px' }}>
        <div className="glass modern-shadow" style={{ padding: '16px', borderRadius: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)' }}>
            <Activity size={18} />
            <span style={{ fontSize: '0.85rem', fontWeight: 500 }}>Total Miles</span>
          </div>
          <span style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)' }}>1,248</span>
        </div>
        
        <div className="glass modern-shadow" style={{ padding: '16px', borderRadius: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)' }}>
            <Zap size={18} />
            <span style={{ fontSize: '0.85rem', fontWeight: 500 }}>Top Speed</span>
          </div>
          <span style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)' }}>142 <span style={{fontSize: '0.9rem'}}>mph</span></span>
        </div>
      </div>

      {/* Recent Drives */}
      <h2 style={{ fontSize: '1.2rem', marginBottom: '16px' }}>Recent Drives</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {[
          { name: 'Canyon Morning Run', dist: '42 mi', date: 'Today, 6:30 AM', time: '45m' },
          { name: 'Pacific Coast Highway', dist: '185 mi', date: 'Sat, 1:00 PM', time: '3h 12m' },
          { name: 'Late Night City Route', dist: '24 mi', date: 'Thu, 11:45 PM', time: '38m' }
        ].map((drive, i) => (
          <div key={i} className="glass modern-shadow" style={{ padding: '16px', borderRadius: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', transition: 'transform 0.2s', cursor: 'pointer' }}>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <div style={{ padding: '10px', borderRadius: '12px', backgroundColor: 'var(--bg-surface)', color: 'var(--accent-color)' }}>
                <Route size={20} />
              </div>
              <div>
                <h4 style={{ margin: 0, fontSize: '1rem', fontWeight: 600 }}>{drive.name}</h4>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)', fontSize: '0.8rem', marginTop: '4px' }}>
                  <Calendar size={12} />
                  <span>{drive.date}</span>
                </div>
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontWeight: 700, fontSize: '1rem' }}>{drive.dist}</div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', marginTop: '4px' }}>{drive.time}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
