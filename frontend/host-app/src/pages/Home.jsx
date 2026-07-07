import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Home = () => {
  const [employeeCount, setEmployeeCount] = useState(0);
  const [productCount, setProductCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        const [empRes, prodRes] = await Promise.all([
          axios.get('http://localhost:5001/api/employee/count'),
          axios.get('http://localhost:5002/api/product/count')
        ]);
        setEmployeeCount(empRes.data.count);
        setProductCount(prodRes.data.count);
        setError('');
      } catch (err) {
        console.error(err);
        setError('Could not retrieve database counts. Ensure backend services are active.');
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="container">
      <div className="welcome-banner">
        <h1>Welcome back!</h1>
        <p style={{ margin: 0, color: '#2563eb', fontSize: '0.95rem', fontWeight: '500' }}>
          Here is a high-level overview of your organization's resources.
        </p>
      </div>

      <h2 style={{ fontSize: '1.25rem', fontWeight: '700', color: '#0f172a', margin: '0 0 1.25rem 0', letterSpacing: '-0.02em' }}>
        System Summary
      </h2>

      {error && (
        <div className="alert alert-danger" style={{ marginBottom: '1.5rem' }}>
          ⚠️ {error}
        </div>
      )}

      {loading ? (
        <div style={{ padding: '3rem', textAlign: 'center', color: '#64748b' }}>
          Loading dashboard metrics...
        </div>
      ) : (
        <div className="dashboard-grid">
          {/* Card 1 */}
          <div className="stats-card">
            <div className="stats-info">
              <h3>Total Employees</h3>
              <p className="stats-number">{employeeCount}</p>
            </div>
            <div className="stats-icon icon-blue">
              <svg style={{ width: '24px', height: '24px' }} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            </div>
          </div>

          {/* Card 2 */}
          <div className="stats-card">
            <div className="stats-info">
              <h3>Total Products</h3>
              <p className="stats-number">{productCount}</p>
            </div>
            <div className="stats-icon icon-green">
              <svg style={{ width: '24px', height: '24px' }} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
          </div>
        </div>
      )}

      <div className="card" style={{ marginTop: '2rem' }}>
        <h3 style={{ margin: '0 0 0.5rem 0', color: '#0f172a', fontSize: '1rem', fontWeight: '600' }}>Active Nodes</h3>
        <p style={{ margin: '0 0 1.25rem 0', color: '#475569', fontSize: '0.875rem', lineHeight: '1.5' }}>
          This system is compiled as a distributed <strong>Module Federation 2.0</strong> workspace. Nodes communicate securely using segregated REST interfaces.
        </p>
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '0.75rem', fontWeight: '500', color: '#475569', padding: '0.375rem 0.75rem', backgroundColor: '#f1f5f9', borderRadius: '0.375rem' }}>
            🟢 Shell Core (Port 3000)
          </span>
          <span style={{ fontSize: '0.75rem', fontWeight: '500', color: '#475569', padding: '0.375rem 0.75rem', backgroundColor: '#f1f5f9', borderRadius: '0.375rem' }}>
            🟢 Employee App (Port 3001)
          </span>
          <span style={{ fontSize: '0.75rem', fontWeight: '500', color: '#475569', padding: '0.375rem 0.75rem', backgroundColor: '#f1f5f9', borderRadius: '0.375rem' }}>
            🟢 Product App (Port 3002)
          </span>
        </div>
      </div>
    </div>
  );
};

export default Home;
