"use server"
import { getUserId } from "@/lib/server-utils";

export async function getUserOrders() {
    try {
        const userId = await getUserId()
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/v1/orders/user/${userId}`, {
            headers: {
                "Content-Type": "application/json"
            }
        })

        const data = await res.json()

        if (!res.ok) {
            return {
                data: null,
                success: false,
                message: data.message || "Failed to fetch user orders"

            }
        }

        return {
            data: data,
            success: true,
            message: data.message || "User orders fetched successfully"
        }

    } catch (error) {
        return {
            data: null,
            success: false,
            message: error as string || "Something went wrong"
        }
    }
}

