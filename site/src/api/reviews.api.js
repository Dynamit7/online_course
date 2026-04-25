import api from "./axios";

export const reviewsApi = {
    getAll: () => api.get('/reviews').then(res => res.data)
}