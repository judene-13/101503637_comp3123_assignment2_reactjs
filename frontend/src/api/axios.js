
import axios from 'axios';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    timeout: 10000
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

api.interceptors.response.use(
    (response) => response,
    (error) => {
        const url = error.config?.url || '';

        const isAuthRequest =
            url.includes('/user/login') ||
            url.includes('/user/signup');

        if (error.response?.status === 401 && !isAuthRequest) {
            localStorage.removeItem('token');
            window.location.replace('/login?expired=true');
        }

        return Promise.reject(error);
    }
);

export default api;
