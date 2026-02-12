import api from '@/services/api';

export const analyticsService = {
  analyzeProject: async (projectId: string) => {
    const response = await api.get(`/analytics/projects/${projectId}/analysis`);
    return response.data;
  },

  assessRisks: async (projectId: string) => {
    const response = await api.get(`/analytics/projects/${projectId}/risks`);
    return response.data;
  },

  optimizeResources: async (projectId: string) => {
    const response = await api.get(`/analytics/projects/${projectId}/resources`);
    return response.data;
  },

  getDashboard: async () => {
    const response = await api.get('/analytics/dashboard');
    return response.data;
  },
};
