import API from './api';

const contactService = {
  submitContact: async (contactData) => {
    const response = await API.post('/contacts', contactData);
    return response.data;
  },

  getContacts: async () => {
    const response = await API.get('/contacts');
    return response.data;
  },

  updateContactStatus: async (id, status) => {
    const response = await API.put(`/contacts/${id}`, { status });
    return response.data;
  },
};

export default contactService;
