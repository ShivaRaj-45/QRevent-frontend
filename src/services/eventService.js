import api from './api';

const eventService = {
  // Public APIs
  getUpcomingEvents: async (page = 0, size = 10) => {
    const response = await api.get(`/events/upcoming?page=${page}&size=${size}`);
    return response.data;
  },

  searchEvents: async (keyword, page = 0, size = 10) => {
    const response = await api.get(`/events/search?keyword=${keyword}&page=${page}&size=${size}`);
    return response.data;
  },

  getEventById: async (eventId) => {
    const response = await api.get(`/events/${eventId}`);
    return response.data;
  },

  // Authenticated User APIs
  registerForEvent: async (eventId) => {
    const response = await api.post(`/registrations/events/${eventId}`);
    return response.data;
  },

  getMyRegistrations: async () => {
    const response = await api.get('/registrations/my-registrations');
    return response.data;
  },

  getRegistrationDetails: async (registrationId) => {
    const response = await api.get(`/registrations/${registrationId}`);
    return response.data;
  },

  // Organizer APIs
  createEvent: async (eventData) => {
    const response = await api.post('/events', eventData);
    return response.data;
  },

  getMyEvents: async (page = 0, size = 10) => {
    const response = await api.get(`/events/my-events?page=${page}&size=${size}`);
    return response.data;
  },

  getEventStats: async (eventId) => {
    const response = await api.get(`/events/${eventId}/stats`);
    return response.data;
  },

  // Check-In APIs (Staff/Organizer)
  verifyQR: async (token) => {
    const response = await api.get(`/checkin/verify?token=${token}`);
    return response.data;
  },

  processCheckIn: async (token) => {
    const response = await api.post('/checkin/scan', { qrToken: token });
    return response.data;
  }
};

export default eventService;
