import React from 'react';
import { Link } from 'react-router-dom';

const ProductTable = ({ products, onDelete }) => {
  return (
    <div className="table-responsive">
      <table className="table">
        <thead>
          <tr>
            <th>SKU</th>
            <th>Name</th>
            <th>Description</th>
            <th>Price</th>
            <th style={{ textAlign: 'right' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((prod) => (
            <tr key={prod.id}>
              <td>
                <span style={{ 
                  backgroundColor: '#f1f5f9', 
                  color: '#475569', 
                  padding: '0.25rem 0.5rem', 
                  borderRadius: '0.375rem',
                  fontSize: '0.75rem',
                  fontWeight: '600',
                  border: '1px solid #cbd5e1'
                }}>
                  {prod.sku}
                </span>
              </td>
              <td>
                <span style={{ fontWeight: '600', color: '#0f172a', fontSize: '0.9rem' }}>{prod.name}</span>
              </td>
              <td style={{ 
                maxWidth: '250px', 
                overflow: 'hidden', 
                textOverflow: 'ellipsis', 
                whiteSpace: 'nowrap',
                color: '#64748b',
                fontSize: '0.875rem'
              }}>
                {prod.description}
              </td>
              <td>
                <span style={{ 
                  color: '#166534', 
                  fontWeight: '700',
                  fontSize: '0.9rem'
                }}>
                  ${prod.price.toFixed(2)}
                </span>
              </td>
              <td style={{ textAlign: 'right' }}>
                <div style={{ display: 'inline-flex', gap: '0.375rem' }}>
                  <Link to={`/product/${prod.id}`} className="btn btn-secondary" style={{ padding: '0.375rem 0.625rem', fontSize: '0.75rem', borderRadius: '0.375rem' }}>
                    View
                  </Link>
                  <Link to={`/product/edit/${prod.id}`} className="btn btn-secondary" style={{ padding: '0.375rem 0.625rem', fontSize: '0.75rem', color: '#2563eb', borderRadius: '0.375rem' }}>
                    Edit
                  </Link>
                  <button 
                    onClick={() => {
                      if (window.confirm(`Are you sure you want to delete ${prod.name}?`)) {
                        onDelete(prod.id);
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

export default ProductTable;
