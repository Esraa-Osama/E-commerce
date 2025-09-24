"use server"

import { getUserToken } from "@/lib/server-utils";

export async function getUserWishlist() {
    try {
        const token = await getUserToken()
        const res = await fetch(`${process.env.API_BASE_URL}/api/v1/wishlist`, {
            headers: {
                token: token as string
            }
        })
        const data = await res.json()

        if (!res.ok) {
            return {
                data: null,
                success: false,
                message: data.message || "Failed to fetch user wishlist"
            }
        }

        return {
            data: data,
            success: true,
            message: data.message || "Wishlist items fetched successfully"
        }

    } catch (error) {
        return {
            data: null,
            success: false,
            message: error as string || "Something went wrong"
        }
    }
}