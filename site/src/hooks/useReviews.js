import { useQuery } from "@tanstack/react-query";
import { reviewsApi } from "../api/reviews.api";

export const useReviews = () => {
    return useQuery({
        queryKey: ['reviews'],
        queryFn: reviewsApi.getAll,
    })
}