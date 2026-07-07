import axios from 'axios';

const API_BASE_URL = 'http://localhost:5002/api/product';

const productService = {
  getAll: async (search = '', page = 1, pageSize = 10) => {
    const response = await axios.get(API_BASE_URL, {
      params: { search, page, pageSize }
    });
    return response.data;
  },

  getById: async (id) => {
    const response = await axios.get(`${API_BASE_URL}/${id}`);
    return response.data;
  },

  create: async (productData) => {
    const response = await axios.post(API_BASE_URL, productData);
    return response.data;
  },

  update: async (id, productData) => {
    const response = await axios.put(`${API_BASE_URL}/${id}`, productData);
    return response.data;
  },

  delete: async (id) => {
    await axios.delete(`${API_BASE_URL}/${id}`);
  },

  getCount: async () => {
    const response = await axios.get(`${API_BASE_URL}/count`);
    return response.data.count;
  }
};

export default productService;
