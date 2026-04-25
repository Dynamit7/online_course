import api from "./axios";

export const enrollmentApi = {
    create: (data) => api.post('enrollments', data).then(res => res.data)
}