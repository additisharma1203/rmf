import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const ProductForm = ({ initialData, onSubmit, submitLabel = 'Save' }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: 0.0,
  });

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'price' ? parseFloat(value) || 0 : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="card">

      <div className="form-group">
        <label className="form-label" htmlFor="name"> Name</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className="input-control"
          required
         
        />
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          className="input-control"
          rows="4"
          required
          style={{ width: '100%', fontFamily: 'inherit' }}
        />
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="price">Price</label>
        <input
          type="number"
          id="price"
          name="price"
          value={formData.price}
          onChange={handleChange}
          className="input-control"
          required
          step="0.01"
          min="0"
        />
      </div>

      <div className="form-actions">
        <button
          type="button"
          onClick={() => navigate('/product')}
          className="btn btn-secondary"
        >
          Cancel
        </button>
        <button type="submit" className="btn btn-primary">
          {submitLabel}
        </button>
      </div>
    </form>
  );
};

export default ProductForm;
