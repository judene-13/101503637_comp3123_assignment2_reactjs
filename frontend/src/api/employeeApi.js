
import api from './axios';

export const getEmployees = async () => {
    const response = await api.get('/emp/employees');
    return response.data.employees;
};

export const getEmployee = async (id) => {
    const response = await api.get(`/emp/employees/${id}`);
    return response.data.employee;
};

export const createEmployee = async (employeeData) => {
    const response = await api.post('/emp/employees', employeeData);
    return response.data;
};

export const updateEmployee = async (id, employeeData) => {
    const response = await api.put(
        `/emp/employees/${id}`,
        employeeData
    );

    return response.data;
};

export const deleteEmployee = async (id) => {
    await api.delete('/emp/employees', {
        params: { eid: id }
    });
};

export const searchEmployees = async (filters) => {
    const response = await api.get('/emp/employees/search', {
        params: filters
    });

    return response.data.employees;
};
