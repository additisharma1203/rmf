import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import employeeService from '../services/employeeService';

const EmployeeDetails = () => {
  const { id } = useParams();
  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        setLoading(true);
        const data = await employeeService.getById(id);
        setEmployee(data);
      } catch (err) {
        console.error(err);
        setError('Failed to fetch employee details.');
      } finally {
        setLoading(false);
      }
    };
    fetchEmployee();
  }, [id]);

  return (
    <div className="container">
      <div className="header-row">
        <h1 className="page-title">Employee Details</h1>
        <Link to="/employee" className="btn btn-secondary">
          Back to List
        </Link>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {loading ? (
        <div style={{ textAlign: 'center', padding: '2rem' }}>Loading employee details...</div>
      ) : employee ? (
        <div className="card" style={{ maxWidth: '600px', margin: '0 auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <div style={{ 
              width: '60px', 
              height: '60px', 
              borderRadius: '50%', 
              backgroundColor: '#e2e8f0', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              fontSize: '1.5rem',
              fontWeight: 'bold',
              color: '#475569'
            }}>
              {employee.name.charAt(0)}
            </div>
            <div>
              <h2 style={{ margin: 0, fontSize: '1.5rem', color: '#0f172a' }}>{employee.name}</h2>
              <span style={{ 
                backgroundColor: '#eff6ff', 
                color: '#1e40af', 
                padding: '0.25rem 0.5rem', 
                borderRadius: '0.25rem',
                fontSize: '0.75rem',
                fontWeight: '500'
              }}>
                {employee.department}
              </span>
            </div>
          </div>

          <div style={{ borderTop: '1px solid #e2e8f0', padding: '1rem 0' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '150px 1fr', gap: '0.5rem', marginBottom: '0.75rem' }}>
              <span style={{ fontWeight: '500', color: '#64748b' }}>Email:</span>
              <span>{employee.email}</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '150px 1fr', gap: '0.5rem', marginBottom: '0.75rem' }}>
              <span style={{ fontWeight: '500', color: '#64748b' }}>Phone:</span>
              <span>{employee.phone}</span>
            </div>
  
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1.5rem', borderTop: '1px solid #e2e8f0', paddingTop: '1.5rem' }}>
            <Link to={`/employee/edit/${employee.id}`} className="btn btn-primary">
              Edit Employee
            </Link>
          </div>
        </div>
      ) : (
        <div className="alert alert-danger">Employee not found.</div>
      )}
    </div>
  );
};

export default EmployeeDetails;
