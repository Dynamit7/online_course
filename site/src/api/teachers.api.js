import api from "./axios";

export const teachersApi = {
    getAll: () => api.get('/teachers').then(res => res.data)
}

