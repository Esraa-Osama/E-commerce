import { forgotPasswordFormStateType } from "@/formstates/forgotpasswordFormState";
import { ForgotPasswordSchema } from "@/schema/forgotpasswordSchema.schema";

export async function forgotPassword(forgotPasswordFormState: forgotPasswordFormStateType, values: FormData): Promise<forgotPasswordFormStateType> {

    const formValues = {
        email: values.get("email")
    }

    const parsedData = ForgotPasswordSchema.safeParse(formValues)

    if (!parsedData.success) {
        return {
            success: false,
            error: parsedData.error.flatten().fieldErrors,
            message: null
        }
    }

    try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/v1/auth/forgotPasswords`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(formValues)
        })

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
            message: error as string || "Something went wrong"
        }
    }
}