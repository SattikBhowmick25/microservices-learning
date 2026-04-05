import axios from "axios";

const API_BASE = "http://localhost:8001/api";

export const adminApi = {
    createTodo: (todo) => axios.post(`${API_BASE}/todos/`, todo),
    getTodos: () => axios.get(`${API_BASE}/todos/`),
    deleteTodo: (id) => axios.delete(`${API_BASE}/todos/${id}/`),
};
