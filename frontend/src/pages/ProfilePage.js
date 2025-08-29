import React, { useEffect, useState } from 'react';
import { FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaGraduationCap, FaEdit } from 'react-icons/fa';

const ProfilePage = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  const profile = {
    name: 'Anjeesha Joshi',
    role: 'Student',
    email: 'anjeesha.joshi@gmail.com',
    phone: '+977 9849657428',
    location: 'Kathmandu, Nepal',
    school: 'Mid Valley International College',
    grade: '10th Grade',
    bio: 'Passionate learner who loves mathematics, science, and community projects. Aiming to make a positive impact through education and collaboration.'
  };

  const initials = profile.name.split(' ').map(part => part[0]).join('').slice(0, 2).toUpperCase();

  return (
    <div className="profile-page-3d">
      <div className="container py-4">
        <div className={`header-3d ${isVisible ? 'visible' : ''}`}>
          <h1 className="title">Profile</h1>
        </div>

        <div className={`grid ${isVisible ? 'visible' : ''}`}>
          {/* Profile Card */}
          <div className="card-3d profile-card">
            <div className="banner"></div>
            <div className="avatar" aria-label={profile.name}>
              <FaUser className="avatar-icon" />
              <span className="avatar-initials">{initials}</span>
            </div>
            <div className="card-body">
              <h2 className="name">{profile.name}</h2>
              <p className="role"><FaGraduationCap /> {profile.role} • {profile.grade}</p>
              <p className="school">{profile.school}</p>
              <p className="bio">{profile.bio}</p>
            </div>
            <div className="card-actions">
              <button className="btn action edit"><FaEdit /> Edit (disabled)</button>
            </div>
          </div>

          {/* Details Card */}
          <div className="card-3d details-card">
            <div className="card-header-3d">
              <h3 className="card-title">Contact & Details</h3>
            </div>
            <div className="details-list">
              <div className="detail-item">
                <div className="icon-wrap primary"><FaEnvelope /></div>
                <div className="detail-text">
                  <div className="label">Email</div>
                  <div className="value">{profile.email}</div>
                </div>
              </div>
              <div className="detail-item">
                <div className="icon-wrap success"><FaPhone /></div>
                <div className="detail-text">
                  <div className="label">Phone</div>
                  <div className="value">{profile.phone}</div>
                </div>
              </div>
              <div className="detail-item">
                <div className="icon-wrap info"><FaMapMarkerAlt /></div>
                <div className="detail-text">
                  <div className="label">Location</div>
                  <div className="value">{profile.location}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .profile-page-3d { min-height: 100vh; background: linear-gradient(135deg, #f8f9fa, #e9ecef); perspective: 1000px; }
        .header-3d { text-align: center; margin-bottom: 1rem; opacity: 0; animation: slideInUp 0.8s ease-out forwards; }
        .header-3d.visible { opacity: 1; }
        .title { font-size: 2.25rem; font-weight: 800; color: #2c3e50; transform: translateZ(20px); }
        .subtitle { color: #6c757d; transform: translateZ(10px); }

        .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1rem; opacity: 0; animation: slideInUp 0.8s ease-out 0.15s forwards; }
        .grid.visible { opacity: 1; }

        .card-3d { background: white; border-radius: 16px; box-shadow: 0 15px 35px rgba(0,0,0,0.08); transform-style: preserve-3d; transition: transform 0.3s ease, box-shadow 0.3s ease; overflow: hidden; }
        .card-3d:hover { transform: rotateY(6deg) rotateX(3deg) translateZ(8px); box-shadow: 0 25px 55px rgba(0,0,0,0.12); }

        .profile-card { position: relative; }
        .banner { height: 110px; background: linear-gradient(135deg, #667eea, #764ba2); }
        .avatar { position: absolute; top: 65px; left: 24px; width: 88px; height: 88px; border-radius: 16px; background: white; box-shadow: 0 10px 25px rgba(0,0,0,0.15); display: flex; align-items: center; justify-content: center; overflow: hidden; }
        .avatar-icon { position: absolute; width: 100%; height: 100%; color: rgba(102,126,234,0.15); }
        .avatar-initials { position: relative; font-weight: 800; font-size: 1.5rem; color: #3b5bdb; }
        .card-body { padding: 1rem; padding-left: 124px; }
        .name { font-size: 1.5rem; font-weight: 800; color: #2c3e50; margin: 0 0 0.25rem 0; }
        .role { color: #6c757d; display: flex; gap: 0.5rem; align-items: center; margin: 0; }
        .school { color: #495057; font-weight: 600; margin-top: 0.5rem; }
        .bio { color: #6c757d; margin-top: 0.75rem; }
        .card-actions { padding: 0 1rem 1rem; }
        .btn.action.edit { border: none; border-radius: 10px; padding: 0.6rem 0.8rem; background: linear-gradient(135deg, #667eea, #764ba2); color: white; display: inline-flex; align-items: center; gap: 0.5rem; cursor: not-allowed; opacity: 0.8; }

        .details-card { display: flex; flex-direction: column; }
        .card-header-3d { padding: 1rem; border-bottom: 1px solid #e9ecef; }
        .card-title { font-size: 1.25rem; font-weight: 700; color: #2c3e50; margin: 0; }
        .details-list { display: flex; flex-direction: column; gap: 0.75rem; padding: 1rem; }
        .detail-item { display: flex; gap: 0.75rem; align-items: center; background: #f8f9fa; border-radius: 12px; padding: 0.75rem; transition: transform 0.2s ease; transform: translateZ(6px); }
        .detail-item:hover { background: white; box-shadow: 0 10px 25px rgba(0,0,0,0.06); transform: translateZ(10px); }
        .icon-wrap { width: 38px; height: 38px; border-radius: 10px; color: white; display: flex; align-items: center; justify-content: center; }
        .icon-wrap.primary { background: linear-gradient(135deg, #667eea, #764ba2); }
        .icon-wrap.success { background: linear-gradient(135deg, #28a745, #20c997); }
        .icon-wrap.info { background: linear-gradient(135deg, #17a2b8, #6f42c1); }
        .label { font-size: 0.8rem; color: #6c757d; }
        .value { font-weight: 600; color: #2c3e50; }

        @keyframes slideInUp { from { opacity: 0; transform: translateY(30px) translateZ(0); } to { opacity: 1; transform: translateY(0) translateZ(0); } }
      `}</style>
    </div>
  );
};

export default ProfilePage;




