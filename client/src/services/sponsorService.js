import API from './api';

const sponsorService = {
  submitSponsor: async (sponsorData) => {
    const response = await API.post('/sponsors', sponsorData);
    return response.data;
  },

  getSponsors: async () => {
    const response = await API.get('/sponsors');
    return response.data;
  },

  updateSponsorStatus: async (id, status) => {
    const response = await API.put(`/sponsors/${id}`, { status });
    return response.data;
  },
};

export default sponsorService;
