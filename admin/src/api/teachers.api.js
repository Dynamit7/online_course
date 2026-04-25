import api from "./axios";


export const teachersApi = {
    getAll: () => 
        api.get("/teachers").then(res => res.data),

    create: (data) =>
        api.post("/admin/teacher", data).then(res => res.data),


    update: (id, data) =>
        api.put(`/admin/teacher/${id}`, data).then(res => res.data),
    
    delete: (id) => 
        api.delete(`/admin/teacher/${id}`).then(res => res.data)

}