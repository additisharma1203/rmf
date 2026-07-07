import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import productService from '../services/productService';
import ProductForm from '../components/ProductForm';

const AddProduct = () => {
  const navigate = useNavigate();
  const [error, setError] = useState('');

  const handleSubmit = async (formData) => {
    try {
      await productService.create(formData);
      navigate('/product');
    } catch (err) {
      console.error(err);
      setError('Failed to create product. Please try again.');
    }
  };

  return (
    <div className="container">
      <div className="header-row">
        <h1 className="page-title">Add Product</h1>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        <ProductForm onSubmit={handleSubmit} submitLabel="Add Product" />
      </div>
    </div>
  );
};

export default AddProduct;
