import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import employeeService from '../services/employeeService';
import EmployeeForm from '../components/EmployeeForm';

const EditEmployee = () => {
  const { id } = useParams();
  const navigate = useNavigate();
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

  const handleSubmit = async (formData) => {
    try {
      await employeeService.update(id, formData);
      navigate('/employee');
    } catch (err) {
      console.error(err);
      setError('Failed to update employee. Please try again.');
    }
  };

  return (
    <div className="container">
      <div className="header-row">
        <h1 className="page-title">Edit Employee</h1>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {loading ? (
        <div style={{ textAlign: 'center', padding: '2rem' }}>Loading employee details...</div>
      ) : employee ? (
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
          <EmployeeForm initialData={employee} onSubmit={handleSubmit} submitLabel="Update Employee" />
        </div>
      ) : (
        <div className="alert alert-danger">Employee not found.</div>
      )}
    </div>
  );
};

export default EditEmployee;
