import React, { Suspense } from 'react';

// Lazy load the remote component
const RemoteEmployeeApp = React.lazy(() => 
  import('employeeApp/EmployeeApp').catch(err => {
    console.error("Error loading remote employeeApp:", err);
    return { default: () => (
      <div className="alert alert-danger" style={{ margin: '2rem' }}>
        <h3>Failed to Load Employee Module</h3>
        {/* <p>The Employee Remote application is offline. Please make sure that the employee-app server is running on <strong>http://localhost:3001</strong>.</p> */}
      </div>
    )};
  })
);

const EmployeePage = () => {
  return (
    <Suspense fallback={<div style={{ padding: '2rem', textAlign: 'center', color: '#64748b' }}>Loading Employee Module...</div>}>
      <RemoteEmployeeApp />
    </Suspense>
  );
};

export default EmployeePage;
