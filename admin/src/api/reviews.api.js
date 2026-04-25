import api from "./axios"

export const reviewsApi = {
  getAll: () =>
    api.get("/reviews").then(res => res.data),

  create: (data) =>
    api.post("/admin/reviews", data).then(res => res.data),

  update: (id, data) =>
    api.put(`/admin/reviews/${id}`, data).then(res => res.data),

  delete: (id) =>
    api.delete(`/admin/reviews/${id}`).then(res => res.data)
}
