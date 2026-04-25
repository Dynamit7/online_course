import {create } from 'zustand'

import { authApi } from '../api/auth.api'


export const useAuthStore = create((set) => ({
    accessToken: localStorage.getItem("accessToken") || null,
    refreshToken: localStorage.getItem("refreshToken") || null,
    userId: localStorage.getItem("user_id") || null,
    isLoading: false,
    error: null,


    login: async(email, password) => {
        set({isLoading: true, error: null})

        try{
            const data = await authApi.login(email, password)

            localStorage.setItem('accessToken', data.accessToken)
            localStorage.setItem('refreshToken', data.refreshToken)
            localStorage.setItem('user_id', data.user_id)


            set({
                accessToken: data.accessToken,
                refreshToken: data.refreshToken,
                userId: data.user_id,
                isLoading: false
            })

        }catch(error){
            set({
                error: error.response?.data?.error || "Ошибка входа",
                isLoading: false
            })
        }

    },

    logout: () => {
        localStorage.removeItem("accessToken")
        localStorage.removeItem("refreshToken")
        localStorage.removeItem("user_id")

        set({
            accessToken: null,
            refreshToken: null,
            userId: null,
            error: null
        })
        
    }

}))