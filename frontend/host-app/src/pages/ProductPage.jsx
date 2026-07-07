import React, { Suspense } from 'react';

// Lazy load the remote component
const RemoteProductApp = React.lazy(() => 
  import('productApp/ProductApp').catch(err => {
    console.error("Error loading remote productApp:", err);
    return { default: () => (
      <div className="alert alert-danger" style={{ margin: '2rem' }}>
        <h3>Failed to Load Product Module</h3>
        {/* <p>The Product Remote application is offline. Please make sure that the product-app server is running on <strong>http://localhost:3002</strong>.</p> */}
      </div>
    )};
  })
);

const ProductPage = () => {
  return (
    <Suspense fallback={<div style={{ padding: '2rem', textAlign: 'center', color: '#64748b' }}>Loading Product Module...</div>}>
      <RemoteProductApp />
    </Suspense>
  );
};

export default ProductPage;
