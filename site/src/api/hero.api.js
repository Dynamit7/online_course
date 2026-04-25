import api from "./axios";

export const herosApi = {
    getAll: () => api.get('/hero').then(res => res.data)
}
