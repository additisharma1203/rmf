import React from 'react';
import { Link } from 'react-router-dom';

const EmployeeTable = ({ employees, onDelete }) => {
  return (
    <div className="table-responsive">
      <table className="table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Department</th>
            <th>Role</th>
            <th style={{ textAlign: 'right' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp.id}>
              <td>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontWeight: '600', color: '#0f172a', fontSize: '0.9rem' }}>{emp.name}</span>
                </div>
              </td>
              <td style={{ color: '#475569', fontSize: '0.875rem' }}>{emp.email}</td>
              <td style={{ color: '#475569', fontSize: '0.875rem' }}>{emp.phone}</td>
              <td>
                <span style={{ 
                  backgroundColor: '#eff6ff', 
                  color: '#2563eb', 
                  padding: '0.25rem 0.5rem', 
                  borderRadius: '0.375rem',
                  fontSize: '0.75rem',
                  fontWeight: '600',
                  border: '1px solid #bfdbfe'
                }}>
                  {emp.department}
                </span>
              </td>
              <td>
                <span style={{ 
                  backgroundColor: '#f8fafc', 
                  color: '#475569', 
                  padding: '0.25rem 0.5rem', 
                  borderRadius: '0.375rem',
                  fontSize: '0.75rem',
                  fontWeight: '500',
                  border: '1px solid #e2e8f0'
                }}>
                  {emp.role}
                </span>
              </td>
              <td style={{ textAlign: 'right' }}>
                <div style={{ display: 'inline-flex', gap: '0.375rem' }}>
                  <Link to={`/employee/${emp.id}`} className="btn btn-secondary" style={{ padding: '0.375rem 0.625rem', fontSize: '0.75rem', borderRadius: '0.375rem' }}>
                    View
                  </Link>
                  <Link to={`/employee/edit/${emp.id}`} className="btn btn-secondary" style={{ padding: '0.375rem 0.625rem', fontSize: '0.75rem', color: '#2563eb', borderRadius: '0.375rem' }}>
                    Edit
                  </Link>
                  <button 
                    onClick={() => {
                      if (window.confirm(`Are you sure you want to delete ${emp.name}?`)) {
                        onDelete(emp.id);
                      }
                    }} 
                    className="btn btn-danger" 
                    style={{ padding: '0.375rem 0.625rem', fontSize: '0.75rem', borderRadius: '0.375rem' }}
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default EmployeeTable;
