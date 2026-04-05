import axios from "axios";

const API_BASE = "http://localhost:8002/api";

export const userApi = {
    getTodos: () => axios.get(`${API_BASE}/todos/`),
    updateStatus: (id, status) =>
        axios.patch(`${API_BASE}/todos/${id}/update_status/`, { status }),
};
