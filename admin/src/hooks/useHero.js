import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { heroApi } from "../api/hero.api";

export const useHero = () => {
    return useQuery({
        queryKey: ["hero"],
        queryFn: heroApi.get
    })
}


export const useCreateHero = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (data) => heroApi.create(data),
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ["hero"]})
        } 
    })
}


