import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import { reviewsApi } from "../api/reviews.api";

export const useReviews = () => {
    return useQuery({
        queryKey: ["reviews"],
        queryFn: reviewsApi.getAll
    })
}


export const useCreateReview = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (data) => reviewsApi.create(data),
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ["reviews"]})
        }
    })
}


export const useUpdateReview = () => {
    const queryClient = useQueryClient()
    
    return useMutation({
        mutationFn: ({id, data}) => reviewsApi.update(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ["reviews"]})
        }
    })
}


export const useDeleteReview = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (id) => reviewsApi.delete(id),
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ["reviews"]})
        }
    })
}