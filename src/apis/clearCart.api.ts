"use server"

import { getUserToken } from "@/lib/server-utils";

export async function clearUserCart() {
    const token = await getUserToken()
    try {
        const res = await fetch(`${process.env.API_BASE_URL}/api/v1/cart`, {
            method: "DELETE",
            headers: {
                token: token as string
            }
        })

        const data = await res.json()

        if (!res.ok) {
            return {
                data: null,
                success: false,
                message: data.message || "Failed to clear cart"
            }
        }

        return {
            data: data,
            success: true,
            message: data.message || "Cart items cleared successfully"
        }
    } catch (error) {
        return {
            data: null,
            success: false,
            message: error as string || "Something went wrong"
        }
    }
}