import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import productService from '../services/productService';
import ProductForm from '../components/ProductForm';

const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const data = await productService.getById(id);
        setProduct(data);
      } catch (err) {
        console.error(err);
        setError('Failed to fetch product details.');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleSubmit = async (formData) => {
    try {
      await productService.update(id, formData);
      navigate('/product');
    } catch (err) {
      console.error(err);
      setError('Failed to update product. Please try again.');
    }
  };

  return (
    <div className="container">
      <div className="header-row">
        <h1 className="page-title">Edit Product</h1>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {loading ? (
        <div style={{ textAlign: 'center', padding: '2rem' }}>Loading product details...</div>
      ) : product ? (
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
          <ProductForm initialData={product} onSubmit={handleSubmit} submitLabel="Update Product" />
        </div>
      ) : (
        <div className="alert alert-danger">Product not found.</div>
      )}
    </div>
  );
};

export default EditProduct;
