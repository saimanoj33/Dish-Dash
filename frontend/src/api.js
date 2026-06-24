import axios from 'axios';

const BASE_URL = 'http://localhost:5000/api';

const api = axios.create({ baseURL: BASE_URL });

export const fetchDishes = () => api.get('/dishes');
export const toggleDish = (dishId) => api.patch(`/dishes/${dishId}/toggle`);

// SSE connection for real-time updates
export const subscribeToDishUpdates = (onUpdate) => {
  const es = new EventSource(`${BASE_URL}/dishes/events`);

  es.onmessage = (e) => {
    const event = JSON.parse(e.data);
    if (event.type === 'DISH_UPDATED') {
      onUpdate(event.data);
    }
  };

  es.onerror = () => {
    console.warn('SSE connection lost. Retrying...');
  };

  return () => es.close(); // cleanup function
};
