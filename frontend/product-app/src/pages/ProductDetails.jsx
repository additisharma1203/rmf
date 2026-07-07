import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import productService from '../services/productService';

const ProductDetails = () => {
  const { id } = useParams();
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

  return (
    <div className="container">
      <div className="header-row">
        <h1 className="page-title">Product Details</h1>
        <Link to="/product" className="btn btn-secondary">
          Back to List
        </Link>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {loading ? (
        <div style={{ textAlign: 'center', padding: '2rem' }}>Loading product details...</div>
      ) : product ? (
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
              {product.name.charAt(0)}
            </div>
          </div>

          <div style={{ borderTop: '1px solid #e2e8f0', padding: '1rem 0' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '150px 1fr', gap: '0.5rem', marginBottom: '0.75rem' }}>
              <span style={{ fontWeight: '500', color: '#64748b' }}>Price:</span>
              <span style={{ fontWeight: '600', color: '#166534' }}>${product.price.toFixed(2)}</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '150px 1fr', gap: '0.5rem', marginBottom: '0.75rem' }}>
              <span style={{ fontWeight: '500', color: '#64748b' }}>Description:</span>
              <span style={{ whiteSpace: 'pre-wrap' }}>{product.description}</span>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1.5rem', borderTop: '1px solid #e2e8f0', paddingTop: '1.5rem' }}>
            <Link to={`/product/edit/${product.id}`} className="btn btn-primary">
              Edit Product
            </Link>
          </div>
        </div>
      ) : (
        <div className="alert alert-danger">Product not found.</div>
      )}
    </div>
  );
};

export default ProductDetails;
