import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import EmployeePage from './pages/EmployeePage';
import ProductPage from './pages/ProductPage';
import './styles.css';

const App = () => {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/employee/*" element={<EmployeePage />} />
        <Route path="/product/*" element={<ProductPage />} />
      </Routes>
    </Layout>
  );
};

export default App;
