import React from 'react';
import Navbar from './Navbar';

const Layout = ({ children }) => {
  return (
    <div className="app-layout">
      {/* Sidebar Navigation */}
      <Navbar />

      {/* Main Content Area */}
      <div className="main-wrapper">
        {/* Topbar Header */}
        <header className="topbar">
          <div className="topbar-title">
             {/* <span className="mfe-badge" style={{ marginLeft: '0.5rem' }}></span> */}
          </div>
        </header>

        {/* Content Body */}
        <main className="content-body">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
