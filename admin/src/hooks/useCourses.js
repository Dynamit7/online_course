import {useQuery, useMutation, useQueryClient} from "@tanstack/react-query"
import { coursesApi } from "../api/courses.api"


export const useCourses = (page = 1, limit = 10) =>{
    return useQuery({
        queryKey: ['courses', page, limit],
        queryFn: () => coursesApi.getALL(page, limit) 
    })

}

export const useCreateCourse = () =>{
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (data) => coursesApi.create(data),
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ["courses"]})
        }
    })
}

export const useUpdateCourse = () => {
    
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: ({id, data}) => coursesApi.update(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ['courses']})
        }
    })
}

export const useDeleteCourse = () =>{
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (id) => coursesApi.delete(id),
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ["courses"]})
        }
    })
}