import api from "./axios";

export const coursesApi = {
    getAll: (page = 1, limit = 10, filters = {}) =>{ 
        const params = {page, limit, ...filters}
        return api.get(`/courses`, {params}).then(res => res.data)
    },

    getById: (id) =>
        api.get(`/courses/${id}`).then(res => res.data)
}

