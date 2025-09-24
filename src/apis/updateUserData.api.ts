"use server"

import { updateUserDataFormStateType } from "@/formstates/updateUserDataFormState"
import { getUserToken } from "@/lib/server-utils"
import { UpdateUserDataSchema } from "@/schema/updateUserDataSchema.schema"

export async function updateUserData(updateUserDataFormState: updateUserDataFormStateType, values: FormData): Promise<updateUserDataFormStateType> {

    const formValues = {
        name: values.get("name"),
        email: values.get("email"),
        phone: values.get("phone")
    }

    const parsedData = UpdateUserDataSchema.safeParse(formValues)
    if (!parsedData.success) {
        return {
            success: false,
            error: parsedData.error.flatten().fieldErrors,
            message: null
        }
    }

    try {
        const token = await getUserToken()
        const res = await fetch(`${process.env.API_BASE_URL}/api/v1/users/updateMe/`,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    token: token as string
                },
                body: JSON.stringify(formValues)
            }
        )

        const data = await res.json()

        if (!res.ok) {
            return {
                success: false,
                error: {},
                message: data.message || "Failed to update user data"
            }
        }

        return {
            success: true,
            error: {},
            message: data.message || "User data updated successfully"
        }

    } catch (error) {
        return {
            success: false,
            error: {},
            message: error as string || "Something went wrong"
        }
    }
}