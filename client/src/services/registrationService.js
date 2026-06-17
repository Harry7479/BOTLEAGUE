import API from './api';

const registrationService = {
  getCompetitions: async () => {
    const response = await API.get('/competitions');
    return response.data;
  },

  registerTeam: async (competitionId, teamData) => {
    const response = await API.post(`/competitions/${competitionId}/register`, teamData);
    return response.data;
  },

  getMyRegistrations: async () => {
    const response = await API.get('/competitions/my-registrations');
    return response.data;
  },

  getAllRegistrations: async () => {
    const response = await API.get('/competitions/admin/registrations');
    return response.data;
  },

  createCompetition: async (compData) => {
    const response = await API.post('/competitions', compData);
    return response.data;
  },

  deleteCompetition: async (id) => {
    const response = await API.delete(`/competitions/${id}`);
    return response.data;
  },
};

export default registrationService;
