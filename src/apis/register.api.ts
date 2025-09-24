"use server"

import { FormStateType } from "@/formstates/formState"
import { registerFormSchema } from "@/schema/register.schema"

export async function handleRegister(formStete: FormStateType, values: FormData): Promise<FormStateType> {

    const formValues = {
        name: values.get("name"),
        email: values.get("email"),
        password: values.get("password"),
        rePassword: values.get("rePassword"),
        phone: values.get("phone")
    }

    const parsedData = registerFormSchema.safeParse(formValues)
    if (!parsedData.success) {
        return {
            success: false,
            error: parsedData.error.flatten().fieldErrors,
            message: null
        }
    }

    try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/v1/auth/signup`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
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
            message: error as string || "Something went wrong",
        }
    }
}