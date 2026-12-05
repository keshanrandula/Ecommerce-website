import api from './api';

export const chatService = {
  /**
   * Send a user message + recent conversation history to the LankaCraft AI Concierge
   * POST /api/chat
   */
  sendMessage: async (message, history = []) => {
    const response = await api.post('/chat', { message, history });
    return response.data;
  },
};

export default chatService;
