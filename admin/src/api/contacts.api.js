import api from "./axios"

export const contactsApi = {
  get: () =>
    api.get("/contacts").then(res => res.data),

  upsert: (data) =>
    api.post("/admin/contacts", data).then(res => res.data)
}
