"use server"

import { getUserToken } from "@/lib/server-utils";

export async function getUserCart() {
    try {
        const token = await getUserToken()
        const res = await fetch(`${process.env.API_BASE_URL}/api/v1/cart`, {
            headers: {
                token: token as string,
            }
        })

        const data = await res.json()

        if (!res.ok) {
            return {
                data: null,
                success: false,
                message: data.message || "Failed to fetch user cart"
            }
        }

        return {
            data: data,
            success: true,
            message: data.message || "Cart items fetched successfully"
        }

    } catch (error) {
        return {
            data: null,
            success: false,
            message: error as string || "Something went wrong"
        }
    }
}