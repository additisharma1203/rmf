import React from 'react';
import { Routes, Route } from 'react-router-dom';
import EmployeeList from './pages/EmployeeList';
import AddEmployee from './pages/AddEmployee';
import EditEmployee from './pages/EditEmployee';
import EmployeeDetails from './pages/EmployeeDetails';
import './styles.css';

const App = () => {
  return (
    <div className="employee-module">
      <Routes>
        <Route path="/" element={<EmployeeList />} />
        <Route path="/new" element={<AddEmployee />} />
        <Route path="/edit/:id" element={<EditEmployee />} />
        <Route path="/:id" element={<EmployeeDetails />} />
      </Routes>
    </div>
  );
};

export default App;
