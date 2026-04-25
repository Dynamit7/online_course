import {useQuery, useMutation, useQueryClient} from '@tanstack/react-query'
import { enrollmentsApi } from '../api/enrollments.api'

export const useEnrollments = (page = 1, limit = 10) => {
    return useQuery({
        queryKey: ['enrollments', page, limit],
        queryFn: () => enrollmentsApi.getAll(page, limit)
    })
} 

export const useUpdateEnrollment = () => {
    const queryClinet = useQueryClient()

    return useMutation({
        mutationFn: ({id, status}) => enrollmentsApi.updateStatus(id, status),
        onSuccess: () => {
            queryClinet.invalidateQueries({queryKey: ['enrollments']})
        }

    })

}

export const useDeleteEnrollment = () => {
    const queryClinet = useQueryClient()

    return useMutation({
        mutationFn: (id) => enrollmentsApi.delete(id),
        onSuccess: () => {
            queryClinet.invalidateQueries({queryKey: ['enrollments']})
        }
    })
}