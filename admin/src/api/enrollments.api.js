import api from "./axios";

export const enrollmentsApi = {
    getAll: (page = 1, limit = 10) => 
        api.get(`/admin/enrollments?page=${page}&limit=${limit}`).then(res => res.data),

    updateStatus: (id, status) => 
        api.put(`/admin/enrollments/${id}`, {status}).then(res => res.data),

    delete: (id) =>
        api.delete(`/admin/enrollments/${id}`).then(res => res.data)

}