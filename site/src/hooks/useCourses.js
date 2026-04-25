import { useQuery } from '@tanstack/react-query'
import { coursesApi } from '../api/courses.api'


export const useCourses = (page = 1, limit = 10, filters = {}) => {
    return useQuery({
        queryKey: ['courses', page, limit, filters],
        queryFn: () => coursesApi.getAll(page, limit, filters)
    })
} 

export const useCourse = (id) => {
    return useQuery({
        queryKey: ['course', id],
        queryFn: () => coursesApi.getById(id),
        enabled: !!id
    })
}