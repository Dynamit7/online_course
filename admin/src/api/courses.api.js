import api from "./axios";

export const coursesApi = {
    
    getALL: (page = 1, limit = 10) => api.get(`/courses?page=${page}&limit=${limit}`).then(res => res.data),

    create: (data) => api.post('/admin/course', data).then(res => res.data),

    update: (id, data) => api.put(`/admin/course/${id}`, data).then(res => res.data),

    delete: (id) =>  api.delete(`/admin/course/${id}`).then(res => res.data)

}


