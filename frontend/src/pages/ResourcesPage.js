import React, { useEffect, useState } from 'react';
import { FaSearch, FaBookOpen, FaDownload, FaFolderOpen, FaTag } from 'react-icons/fa';

const dummyResources = [
  { id: 1, title: 'Algebra Basics Worksheet', subject: 'Math', grade: '8th', type: 'Worksheet', size: '120 KB' },
  { id: 2, title: 'Photosynthesis Slide Deck', subject: 'Science', grade: '10th', type: 'Slides', size: '2.3 MB' },
  { id: 3, title: 'Reading Comprehension Pack', subject: 'English', grade: '6th', type: 'PDF', size: '890 KB' },
  { id: 4, title: 'World War II Summary', subject: 'History', grade: '9th', type: 'Article', size: '340 KB' },
  { id: 5, title: 'Art Techniques Guide', subject: 'Art', grade: 'All', type: 'Guide', size: '1.1 MB' },
  { id: 6, title: 'Geometry Practice Set', subject: 'Math', grade: '10th', type: 'Worksheet', size: '150 KB' },
];

const chipColor = (subject) => {
  switch (subject) {
    case 'Math': return 'primary';
    case 'Science': return 'success';
    case 'English': return 'info';
    case 'History': return 'warning';
    case 'Art': return 'danger';
    default: return 'secondary';
  }
};

const ResourcesPage = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [query, setQuery] = useState('');
  const [subject, setSubject] = useState('all');

  useEffect(() => {
    const t = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  const subjects = ['all', ...Array.from(new Set(dummyResources.map(r => r.subject)))];

  const filtered = dummyResources.filter((r) => {
    const matchesQuery = r.title.toLowerCase().includes(query.toLowerCase());
    const matchesSubject = subject === 'all' ? true : r.subject === subject;
    return matchesQuery && matchesSubject;
  });

  return (
    <div className="resources-page-3d">
      <div className="container py-4">
        <div className={`header-3d ${isVisible ? 'visible' : ''}`}>
          <h1 className="title">Educational Resources</h1>
        </div>

        <div className={`toolbar-3d ${isVisible ? 'visible' : ''}`}>
          <div className="search-box">
            <FaSearch className="search-icon" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search resources..." />
          </div>
          <div className="filters">
            <FaFolderOpen />
            <select value={subject} onChange={(e) => setSubject(e.target.value)}>
              {subjects.map(s => (
                <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
              ))}
            </select>
          </div>
        </div>

        <div className={`grid ${isVisible ? 'visible' : ''}`}>
          {filtered.map((r, index) => (
            <div key={r.id} className="card-3d" style={{animationDelay: `${0.2 + index * 0.05}s`}}>
              <div className="card-body">
                <div className="icon-wrap subject">
                  <FaBookOpen />
                </div>
                <h3 className="card-title">{r.title}</h3>
                <p className="meta"><FaTag /> {r.type} • Grade {r.grade}</p>
                <div className="chips">
                  <span className={`chip chip-${chipColor(r.subject)}`}>{r.subject}</span>
                  <span className="chip chip-muted">{r.size}</span>
                </div>
              </div>
              <div className="card-actions">
                <button className="btn action download"><FaDownload /> Download</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .resources-page-3d { min-height: 100vh; background: linear-gradient(135deg, #f8f9fa, #e9ecef); perspective: 1000px; }
        .header-3d { text-align: center; margin-bottom: 1rem; opacity: 0; animation: slideInUp 0.8s ease-out forwards; }
        .header-3d.visible { opacity: 1; }
        .title { font-size: 2.25rem; font-weight: 800; color: #2c3e50; transform: translateZ(20px); }
        .subtitle { color: #6c757d; transform: translateZ(10px); }

        .toolbar-3d { display: flex; gap: 1rem; justify-content: center; align-items: center; margin: 1rem 0 2rem; opacity: 0; animation: slideInUp 0.8s ease-out 0.1s forwards; }
        .toolbar-3d.visible { opacity: 1; }
        .search-box { position: relative; }
        .search-icon { position: absolute; left: 0.75rem; top: 50%; transform: translateY(-50%); color: #6c757d; }
        .search-box input { padding: 0.75rem 1rem 0.75rem 2.25rem; border: 2px solid #e9ecef; border-radius: 25px; width: 280px; background: white; }
        .filters { display: flex; gap: 0.5rem; align-items: center; background: white; border: 2px solid #e9ecef; border-radius: 25px; padding: 0.5rem 0.75rem; }
        .filters select { border: none; outline: none; background: transparent; }

        .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1rem; opacity: 0; animation: slideInUp 0.8s ease-out 0.2s forwards; }
        .grid.visible { opacity: 1; }
        .card-3d { background: white; border-radius: 16px; box-shadow: 0 15px 35px rgba(0,0,0,0.08); transform-style: preserve-3d; transition: transform 0.3s ease, box-shadow 0.3s ease; overflow: hidden; display: flex; flex-direction: column; }
        .card-3d:hover { transform: rotateY(8deg) rotateX(4deg) translateZ(10px); box-shadow: 0 25px 55px rgba(0,0,0,0.12); }
        .card-body { padding: 1rem; }
        .icon-wrap.subject { width: 48px; height: 48px; border-radius: 12px; background: linear-gradient(135deg, #667eea, #764ba2); color: white; display: flex; align-items: center; justify-content: center; transform: translateZ(8px); box-shadow: 0 10px 20px rgba(102,126,234,0.25); }
        .card-title { font-size: 1.05rem; font-weight: 700; color: #2c3e50; margin: 0.75rem 0 0.25rem 0; }
        .meta { color: #6c757d; font-size: 0.9rem; display: flex; gap: 0.5rem; align-items: center; }
        .chips { display: flex; gap: 0.5rem; margin-top: 0.75rem; }
        .chip { padding: 0.25rem 0.5rem; border-radius: 12px; font-size: 0.75rem; font-weight: 700; }
        .chip-muted { background: #f1f3f5; color: #6c757d; }
        .chip-primary { background: rgba(102,126,234,0.12); color: #3b5bdb; }
        .chip-success { background: rgba(40,167,69,0.12); color: #2f9e44; }
        .chip-info { background: rgba(23,162,184,0.12); color: #0ca6b3; }
        .chip-warning { background: rgba(255,193,7,0.12); color: #b08900; }
        .chip-danger { background: rgba(220,53,69,0.12); color: #c92a2a; }
        .chip-secondary { background: rgba(108,117,125,0.12); color: #495057; }
        .card-actions { padding: 0.75rem 1rem 1rem; }
        .btn.action { width: 100%; display: inline-flex; gap: 0.5rem; align-items: center; justify-content: center; border: none; border-radius: 10px; padding: 0.6rem 0.8rem; color: white; background: linear-gradient(135deg, #667eea, #764ba2); cursor: pointer; transition: transform 0.2s ease; }
        .btn.action:hover { transform: translateZ(8px) scale(1.02); }

        @keyframes slideInUp { from { opacity: 0; transform: translateY(30px) translateZ(0); } to { opacity: 1; transform: translateY(0) translateZ(0); } }
      `}</style>
    </div>
  );
};

export default ResourcesPage;




