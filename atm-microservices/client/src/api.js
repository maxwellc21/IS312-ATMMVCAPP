const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';

export const api = {
  register: async (payload) => {
    const res = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    return res.json();
  },

  login: async (payload) => {
    const res = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    return res.json();
  },

  getAccount: async (userId) => {
    const res = await fetch(`${API_URL}/accounts/user/${userId}`);
    return res.json();
  },

  getTransactions: async (userId) => {
    const res = await fetch(`${API_URL}/transactions/user/${userId}`);
    return res.json();
  },

  transact: async (payload) => {
    const res = await fetch(`${API_URL}/transactions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    return res.json();
  }
};
