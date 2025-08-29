import React, { useEffect, useState } from 'react';
import { FaSearch, FaFilter, FaEye, FaEdit, FaTrash } from 'react-icons/fa';

const dummyRequests = [
  { id: 1, title: 'Math Tutoring Needed', student: 'Sarah Johnson', grade: '8th Grade', status: 'pending', priority: 'high' },
  { id: 2, title: 'Science Project Help', student: 'Mike Chen', grade: '10th Grade', status: 'approved', priority: 'medium' },
  { id: 3, title: 'Reading Support', student: 'Emma Davis', grade: '6th Grade', status: 'completed', priority: 'low' },
  { id: 4, title: 'Art Workshop', student: 'Alex Brown', grade: '9th Grade', status: 'pending', priority: 'medium' },
  { id: 5, title: 'History Presentation', student: 'Liam Smith', grade: '11th Grade', status: 'approved', priority: 'high' },
];

const RequestsPage = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => {
    const t = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  const filtered = dummyRequests.filter((r) => {
    const matchesQuery = r.title.toLowerCase().includes(query.toLowerCase()) || r.student.toLowerCase().includes(query.toLowerCase());
    const matchesStatus = statusFilter === 'all' ? true : r.status === statusFilter;
    return matchesQuery && matchesStatus;
  });

  return (
    <div className="requests-page-3d">
      <div className="container py-4">
        <div className={`header-3d ${isVisible ? 'visible' : ''}`}>
          <h1 className="title">Help Requests</h1>
        </div>

        <div className={`toolbar-3d ${isVisible ? 'visible' : ''}`}>
          <div className="search-box">
            <FaSearch className="search-icon" />
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by title or student..." />
          </div>
          <div className="filters">
            <FaFilter />
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              <option value="all">All</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="completed">Completed</option>
            </select>
          </div>
        </div>

        <div className={`grid ${isVisible ? 'visible' : ''}`}>
          {filtered.map((r, index) => (
            <div key={r.id} className="card-3d" style={{animationDelay: `${0.2 + index * 0.05}s`}}>
              <div className="card-header">
                <span className={`badge status ${r.status}`}>{r.status}</span>
                <span className={`badge priority ${r.priority}`}>{r.priority} priority</span>
              </div>
              <div className="card-body">
                <h3 className="card-title">{r.title}</h3>
                <p className="card-sub">{r.student} • {r.grade}</p>
              </div>
              <div className="card-actions">
                <button className="btn action view" title="View"><FaEye /></button>
                <button className="btn action edit" title="Edit"><FaEdit /></button>
                <button className="btn action delete" title="Delete"><FaTrash /></button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .requests-page-3d { min-height: 100vh; background: linear-gradient(135deg, #f8f9fa, #e9ecef); perspective: 1000px; }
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
        .card-3d { background: white; border-radius: 16px; box-shadow: 0 15px 35px rgba(0,0,0,0.08); transform-style: preserve-3d; transition: transform 0.3s ease, box-shadow 0.3s ease; overflow: hidden; }
        .card-3d:hover { transform: rotateY(8deg) rotateX(4deg) translateZ(10px); box-shadow: 0 25px 55px rgba(0,0,0,0.12); }
        .card-header { display: flex; justify-content: space-between; padding: 0.75rem 1rem; background: #f8f9fa; }
        .badge { padding: 0.25rem 0.5rem; border-radius: 12px; font-size: 0.75rem; font-weight: 700; text-transform: capitalize; }
        .status.pending { background: rgba(255,193,7,0.12); color: #856404; }
        .status.approved { background: rgba(40,167,69,0.12); color: #155724; }
        .status.completed { background: rgba(23,162,184,0.12); color: #0c5460; }
        .priority.high { background: rgba(220,53,69,0.12); color: #721c24; }
        .priority.medium { background: rgba(255,193,7,0.12); color: #856404; }
        .priority.low { background: rgba(40,167,69,0.12); color: #155724; }
        .card-body { padding: 1rem; }
        .card-title { font-size: 1.1rem; font-weight: 700; color: #2c3e50; margin: 0 0 0.25rem 0; }
        .card-sub { color: #6c757d; margin: 0; }
        .card-actions { display: flex; gap: 0.5rem; padding: 0.75rem 1rem 1rem; }
        .btn.action { width: 36px; height: 36px; border: none; border-radius: 50%; color: white; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: transform 0.2s ease; }
        .btn.action.view { background: var(--bs-info); }
        .btn.action.edit { background: var(--bs-warning); }
        .btn.action.delete { background: var(--bs-danger); }
        .btn.action:hover { transform: translateZ(8px) scale(1.05); }

        @keyframes slideInUp { from { opacity: 0; transform: translateY(30px) translateZ(0); } to { opacity: 1; transform: translateY(0) translateZ(0); } }
      `}</style>
    </div>
  );
};

export default RequestsPage;




