import api from "./axios";

export const usersApi = {
    getAll: () => api.get("/admin/users").then(res => res.data),

    create: (data) => api.post('/admin/users', data).then(res => res.data),

    update: (id, data) => api.put(`/admin/users/${id}`, data).then(res => res.data),

    delete: (id) => api.delete(`/admin/users/${id}`).then(res => res.data)
}
