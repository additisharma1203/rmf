import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();

  const isRouteActive = (path) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <nav className="sidebar">
      <div className="sidebar-logo">
        <svg 
          style={{ width: '22px', height: '22px', color: '#2563eb' }} 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2.5"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
        <span style={{ letterSpacing: '-0.03em', fontWeight: '800' }}>CorpPortal</span>
      </div>
      
      <ul className="sidebar-menu">
        <li className={`sidebar-item ${isRouteActive('/') ? 'active' : ''}`}>
          <Link to="/">
            <svg style={{ width: '18px', height: '18px', marginRight: '0.75rem' }} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2v-4z" />
            </svg>
            Dashboard
          </Link>
        </li>
        <li className={`sidebar-item ${isRouteActive('/employee') ? 'active' : ''}`}>
          <Link to="/employee">
            <svg style={{ width: '18px', height: '18px', marginRight: '0.75rem' }} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
            Employees
          </Link>
        </li>
        <li className={`sidebar-item ${isRouteActive('/product') ? 'active' : ''}`}>
          <Link to="/product">
            <svg style={{ width: '18px', height: '18px', marginRight: '0.75rem' }} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
            Products
          </Link>
        </li>
      </ul>

      <div className="sidebar-footer">
        <div style={{ fontWeight: '600', color: '#0f172a', marginBottom: '0.25rem' }}>CorpPortal Web</div>
        <div>Module Fed 2.0</div>
      </div>
    </nav>
  );
};

export default Navbar;
