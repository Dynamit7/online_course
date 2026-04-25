import { useMutation } from '@tanstack/react-query'
import { enrollmentApi } from '../api/enrollment.api'


export const useEnrollment = () => {
    return useMutation({
        mutationFn: (data) => enrollmentApi.create(data)
    })
}