import React from 'react';
import { Routes, Route } from 'react-router-dom';
import ProductList from './pages/ProductList';
import AddProduct from './pages/AddProduct';
import EditProduct from './pages/EditProduct';
import ProductDetails from './pages/ProductDetails';
import './styles.css';

const App = () => {
  return (
    <div className="product-module">
      <Routes>
        <Route path="/" element={<ProductList />} />
        <Route path="/new" element={<AddProduct />} />
        <Route path="/edit/:id" element={<EditProduct />} />
        <Route path="/:id" element={<ProductDetails />} />
      </Routes>
    </div>
  );
};

export default App;
