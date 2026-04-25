import { useQuery } from "@tanstack/react-query";
import { herosApi } from "../api/hero.api";

export const useHero = () => {
    return useQuery({
        queryKey: ['hero'],
        queryFn: herosApi.getAll
    })
} 