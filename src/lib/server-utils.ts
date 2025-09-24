"use server"

import { decode } from "next-auth/jwt"
import { cookies } from "next/headers"


export async function getDecodedToken() {
    const cookeis = await cookies()
    const encodedToken = cookeis.get("next-auth.session-token")?.value || cookeis.get("__Secure-next-auth.session-token")?.value
    const decodedToken = await decode({ token: encodedToken, secret: process.env.AUTH_SECRET! })
    return decodedToken
}


export async function getUserToken() {
    const decodedToken = await getDecodedToken()
    const token = decodedToken?.token ?? null
    return token
}


export async function getUserId() {
    const decodedToken = await getDecodedToken()
    const userId = decodedToken?.sub ?? null
    return userId
}