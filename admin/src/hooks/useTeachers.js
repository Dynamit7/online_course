import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { teachersApi } from "../api/teachers.api";

export const useTeachers = () => {
    return useQuery({
        queryKey: ["teachers"],
        queryFn: teachersApi.getAll
    })
}

export const useCreateTeacher = () =>{
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (data) => teachersApi.create(data),
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ["teachers"]})
        }
    })

}


export const useUpdateTeacher = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: ({id, data}) => teachersApi.update(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ["teachers"]})
        }
    })
}

export const useDeleteTeacher = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (id) => teachersApi.delete(id),
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ["teachers"]})
        }
    })
}