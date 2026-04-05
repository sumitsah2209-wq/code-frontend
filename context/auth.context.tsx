'use client'

import { getProfile } from "@/api/auth.api"
import { IUser } from "@/types/auth.types"
import { useQuery } from "@tanstack/react-query"
import { createContext, ReactNode } from "react"


type IContext = {
    user: IUser | null,
    isAuthenticated: boolean,
    isLoading: boolean,
    updateUser?: (u: IUser) => void
}



const initialValues: IContext = {
    user: null,
    isAuthenticated: false,
    isLoading: false,
    updateUser: (user: IUser) => { }
}

// context
export const AuthContext = createContext<IContext>(initialValues)

// provider
export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const { isLoading, data } = useQuery({
        queryFn: getProfile,
        queryKey: ['get-profile'],
        refetchOnReconnect: true,
    })
    return (
        <AuthContext.Provider value={{ user: data?.data, isAuthenticated: !!data?.data, isLoading: isLoading }} >
            {children}
        </AuthContext.Provider>
    )
}