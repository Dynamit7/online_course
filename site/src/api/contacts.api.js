import api from "./axios";

export const contactsApi = {
    getAll: () => api.get('/contacts').then(res => res.data)
}

