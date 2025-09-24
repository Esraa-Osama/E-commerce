"use server"

import { getUserToken } from "@/lib/server-utils";

export async function updateProductQuantity(productId: string, count: number) {
    try {
        const token = await getUserToken()
        const res = await fetch(`${process.env.API_BASE_URL}/api/v1/cart/${productId}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                token: token as string
            },
            body: JSON.stringify({
                count: count
            })
        })

        const data = await res.json()


        if (!res.ok) {
            return {
                data: null,
                success: false,
                message: data.message || "Failed to update product quantity"
            }
        }

        return {
            data: data,
            success: true,
            message: "Produce quantity updated successfully"
        }

    } catch (error) {
        return {
            data: null,
            success: false,
            message: error as string || "Something went wrong"
        }
    }
}