"use server"

import { changePasswordFormStateType } from "@/formstates/changePasswordFormState"
import { getUserToken } from "@/lib/server-utils"
import { ChangePasswordSchema } from "@/schema/changePasswordSchema.schema"

export async function changePassword(changePasswordFormState: changePasswordFormStateType, values: FormData): Promise<changePasswordFormStateType> {

    const formValues = {
        currentPassword: values.get("currentPassword"),
        password: values.get("password"),
        rePassword: values.get("rePassword")
    }

    const parsedData = ChangePasswordSchema.safeParse(formValues)
    if (!parsedData.success) {
        return {
            success: false,
            error: parsedData.error.flatten().fieldErrors,
            message: null
        }
    }

    try {
        const token = await getUserToken()
        const res = await fetch(`${process.env.API_BASE_URL}/api/v1/users/changeMyPassword`,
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
                message: data.message
            }
        }

        return {
            success: true,
            error: {},
            message: data.message,
        }

    } catch (error) {
        return {
            success: false,
            error: {},
            message: error as string
        }
    }
}