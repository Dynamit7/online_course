import api from "./axios"

export const heroApi = {
  get: () =>
    api.get("/hero").then(res => res.data),

  create: (data) =>
    api.post("/admin/hero", data).then(res => res.data)
}
