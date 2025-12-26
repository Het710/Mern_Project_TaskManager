import axios from "axios";

const BASE_URL = "http://localhost:5000/api/tasks";

export const getTasks = () => {
  return axios.get(BASE_URL);
};

export const createTask = (task) => {
  return axios.post(BASE_URL, task);
};

export const updateTask = (id, updatedFields) => {
  return axios.put(`${BASE_URL}/${id}`, updatedFields);
};

export const deleteTask = (id) => {
  return axios.delete(`${BASE_URL}/${id}`);
};