import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { usersApi } from "../api/users.api"

export const useUsers = () => {
    return useQuery({
        queryKey: ['users'],
        queryFn: usersApi.getAll
    })
}

export const useCreateUser = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (data) => usersApi.create(data),
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ['users']})
        }
    })
}

export const useUpdateUser = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: ({ id, data }) => usersApi.update(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ['users']})
        }
    })
}


export const useDeleteUser = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (id) => usersApi.delete(id),
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ['users']})
        }
    })

}