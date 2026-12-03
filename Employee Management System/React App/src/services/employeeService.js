import axios from 'axios';

const BASE_URL = '/employees';

export const getAllEmployees = () => axios.get(BASE_URL);

export const getEmployeeById = (id) => axios.get(`${BASE_URL}/${id}`);

export const searchEmployeesByName = (name) =>
  axios.get(`${BASE_URL}/search`, { params: { name } });

export const addEmployee = (employee) => axios.post(BASE_URL, employee);

export const updateEmployeeDetails = (id, employee) =>
  axios.put(`${BASE_URL}/${id}`, employee);

export const updateEmployeeNameOnly = (id, empName) =>
  axios.patch(`${BASE_URL}/${id}/name`, { empName });

export const deleteEmployeeById = (id) => axios.delete(`${BASE_URL}/${id}`);