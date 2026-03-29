import { useState, lazy, Suspense } from 'react';
import { apps } from './apps';

// Lazy-load each JSX app from jsxfiles/
const modules = import.meta.glob('../jsxfiles/*.jsx');

function getComponent(id) {
  const path = `../jsxfiles/${id}.jsx`;
  if (!modules[path]) return null;
  return lazy(modules[path]);
}

const categories = [...new Set(apps.map((a) => a.category))];

export default function Dashboard() {
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState('All');

  if (selected) {
    const Component = getComponent(selected.id);
    if (!Component) return <div>Component not found</div>;
    return (
      <div style={{ minHeight: '100vh', background: '#f5f5f5' }}>
        <nav style={navStyle}>
          <button onClick={() => setSelected(null)} style={backBtnStyle}>
            ← Dashboard
          </button>
          <span style={{ fontWeight: 600, fontSize: 16 }}>{selected.title}</span>
          <span style={{ color: '#888', fontSize: 13 }}>{selected.category}</span>
        </nav>
        <div style={{ padding: 16 }}>
          <Suspense fallback={<div style={{ textAlign: 'center', padding: 40 }}>Loading...</div>}>
            <Component />
          </Suspense>
        </div>
      </div>
    );
  }

  const filtered = filter === 'All' ? apps : apps.filter((a) => a.category === filter);

  return (
    <div style={{ minHeight: '100vh', background: '#f5f5f5' }}>
      <header style={headerStyle}>
        <h1 style={{ margin: 0, fontSize: 24 }}>CompSys Study Apps</h1>
        <p style={{ margin: '4px 0 0', color: '#666', fontSize: 14 }}>
          정보처리기사 / 컴퓨터시스템 학습 앱 모음 ({apps.length}개)
        </p>
      </header>

      <div style={{ padding: '0 24px 24px' }}>
        {/* Category Filter */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
          {['All', ...categories].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              style={{
                ...filterBtnStyle,
                background: filter === cat ? '#2563eb' : '#fff',
                color: filter === cat ? '#fff' : '#333',
                border: filter === cat ? '1px solid #2563eb' : '1px solid #ddd',
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* App Cards */}
        <div style={gridStyle}>
          {filtered.map((app) => (
            <div
              key={app.id}
              onClick={() => setSelected(app)}
              style={cardStyle}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'none';
                e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.1)';
              }}
            >
              <div style={{ fontSize: 11, color: '#2563eb', fontWeight: 600, marginBottom: 6 }}>
                {app.category}
              </div>
              <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 8 }}>{app.title}</div>
              <div style={{ fontSize: 13, color: '#666', lineHeight: 1.5 }}>{app.description}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const navStyle = {
  display: 'flex',
  alignItems: 'center',
  gap: 16,
  padding: '12px 24px',
  background: '#fff',
  borderBottom: '1px solid #e5e7eb',
  position: 'sticky',
  top: 0,
  zIndex: 100,
};

const backBtnStyle = {
  background: '#f3f4f6',
  border: '1px solid #d1d5db',
  borderRadius: 6,
  padding: '6px 14px',
  cursor: 'pointer',
  fontSize: 14,
  fontWeight: 500,
};

const headerStyle = {
  padding: '32px 24px 20px',
  background: '#fff',
  borderBottom: '1px solid #e5e7eb',
  marginBottom: 20,
};

const filterBtnStyle = {
  borderRadius: 20,
  padding: '6px 16px',
  cursor: 'pointer',
  fontSize: 13,
  fontWeight: 500,
  transition: 'all 0.15s',
};

const gridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
  gap: 16,
};

const cardStyle = {
  background: '#fff',
  borderRadius: 10,
  padding: 20,
  cursor: 'pointer',
  boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
  transition: 'all 0.2s',
  border: '1px solid #e5e7eb',
};
