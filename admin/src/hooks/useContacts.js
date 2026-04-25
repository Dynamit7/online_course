import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { contactsApi } from "../api/contacts.api";


export const useContacts = () => {
    return useQuery({
        queryKey: ['contacts'],
        queryFn: contactsApi.get
    })
}

export const useUpsertContact = () => {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: (data) => contactsApi.upsert(data),
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ["contacts"]})
        }
    })
}