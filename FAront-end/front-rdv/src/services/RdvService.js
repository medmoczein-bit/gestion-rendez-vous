import axios from 'axios';

const API_URL = 'http://localhost:8082/api/rdvs';

const RdvService = {
  getAll() {
    return axios.get(API_URL);
  },

  getById(id) {
    return axios.get(`${API_URL}/${id}`);
  },

  create(rdv) {
    return axios.post(API_URL, rdv);
  },

  update(id, rdv) {
    return axios.put(`${API_URL}/${id}`, rdv);
  },

  delete(id) {
    return axios.delete(`${API_URL}/${id}`);
  },

  search(params) {
    return axios.get(`${API_URL}/search`, { params });
  }
};

export default RdvService;
