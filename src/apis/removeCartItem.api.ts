"use server"

import { getUserToken } from "@/lib/server-utils";

export async function removeCartItem(productId: string) {
    try {
        const token = await getUserToken()
        const res = await fetch(`${process.env.API_BASE_URL}/api/v1/cart/${productId}`, {
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
                token: token as string
            }
        })

        const data = await res.json()

        if (!res.ok) {
            return {
                data: null,
                success: false,
                message: data.message || "Failed to delete product from cart"
            }
        }

        return {
            data: data,
            success: true,
            message: "Produce deleted successfully"
        }

    } catch (error) {
        return {
            data: null,
            success: false,
            message: error as string || "Something went wrong"
        }
    }
}