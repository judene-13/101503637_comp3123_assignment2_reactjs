
import api from './axios';

export const signupUser = async (userData) => {
    const response = await api.post('/user/signup', userData);
    return response.data;
};

export const loginUser = async (credentials) => {
    const response = await api.post('/user/login', credentials);
    return response.data;
};
