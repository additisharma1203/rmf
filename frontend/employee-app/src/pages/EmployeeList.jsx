import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import employeeService from '../services/employeeService';
import EmployeeTable from '../components/EmployeeTable';

const EmployeeList = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const pageSize = 5;

  const fetchEmployees = async () => {
    try {
      setLoading(true);
      const data = await employeeService.getAll(search, page, pageSize);
      setEmployees(data.items || []);
      setTotalPages(Math.ceil((data.totalCount || 0) / pageSize) || 1);
      setError('');
    } catch (err) {
      console.error(err);
      setError('Failed to load employees.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, [page]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setPage(1);
    fetchEmployees();
  };

  const handleDelete = async (id) => {
    try {
      await employeeService.delete(id);
      fetchEmployees();
    } catch (err) {
      console.error(err);
      setError('Failed to delete employee.');
    }
  };

  return (
    <div className="container">
      <div className="header-row">
        <h1 className="page-title">Employees</h1>
        <Link to="/employee/new" className="btn btn-primary">
           Add New Employee
        </Link>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="card">
        <form onSubmit={handleSearchSubmit} className="search-container">
          <input
            type="text"
            
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-control"
            style={{ flex: 1 }}
          />
          <button type="submit" className="btn btn-secondary">
            Search
          </button>
        </form>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '2rem' }}>Loading employees...</div>
        ) : employees.length === 0 ? (
          <div className="no-data">No employees found.</div>
        ) : (
          <>
            <EmployeeTable employees={employees} onDelete={handleDelete} />
            
            <div className="pagination">
              <div style={{ fontSize: '0.875rem', color: '#64748b' }}>
                Page {page} of {totalPages}
              </div>
              <div className="pagination-btn-group">
                <button
                  onClick={() => setPage((p) => Math.max(p - 1, 1))}
                  disabled={page === 1}
                  className="btn btn-secondary"
                  style={{ padding: '0.25rem 0.75rem' }}
                >
                  Previous
                </button>
                <button
                  onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
                  disabled={page === totalPages}
                  className="btn btn-secondary"
                  style={{ padding: '0.25rem 0.75rem' }}
                >
                  Next
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default EmployeeList;
