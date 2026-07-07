import axios from 'axios';

const API_BASE_URL = 'http://localhost:5001/api/employee';

const employeeService = {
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

  create: async (employeeData) => {
    const response = await axios.post(API_BASE_URL, employeeData);
    return response.data;
  },

  update: async (id, employeeData) => {
    const response = await axios.put(`${API_BASE_URL}/${id}`, employeeData);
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

export default employeeService;
