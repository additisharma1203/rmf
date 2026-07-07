import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import productService from '../services/productService';
import ProductTable from '../components/ProductTable';

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const pageSize = 5;

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const data = await productService.getAll(search, page, pageSize);
      setProducts(data.items || []);
      setTotalPages(Math.ceil((data.totalCount || 0) / pageSize) || 1);
      setError('');
    } catch (err) {
      console.error(err);
      setError('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [page]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setPage(1);
    fetchProducts();
  };

  const handleDelete = async (id) => {
    try {
      await productService.delete(id);
      fetchProducts();
    } catch (err) {
      console.error(err);
      setError('Failed to delete product.');
    }
  };

  return (
    <div className="container">
      <div className="header-row">
        <h1 className="page-title">Products</h1>
        <Link to="/product/new" className="btn btn-primary">
          Add Product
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
          <div style={{ textAlign: 'center', padding: '2rem' }}>Loading products...</div>
        ) : products.length === 0 ? (
          <div className="no-data">No products found.</div>
        ) : (
          <>
            <ProductTable products={products} onDelete={handleDelete} />
            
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

export default ProductList;
