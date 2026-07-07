import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import employeeService from '../services/employeeService';
import EmployeeForm from '../components/EmployeeForm';

const AddEmployee = () => {
  const navigate = useNavigate();
  const [error, setError] = useState('');

  const handleSubmit = async (formData) => {
    try {
      await employeeService.create(formData);
      navigate('/employee');
    } catch (err) {
      console.error(err);
      setError('Failed to create employee. Please try again.');
    }
  };

  return (
    <div className="container">
      <div className="header-row">
        <h1 className="page-title">Add Employee</h1>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        <EmployeeForm onSubmit={handleSubmit} submitLabel="Add Employee" />
      </div>
    </div>
  );
};

export default AddEmployee;
