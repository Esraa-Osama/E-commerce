import { resetPasswordFormStateType } from "@/formstates/resetpasswordFormState";
import { ResetPasswordSchema } from "@/schema/resetpasswordSchema.schema";

export async function resetPassword(resetPasswordFormState: resetPasswordFormStateType, values: FormData): Promise<resetPasswordFormStateType> {

    const formValues = {
        email: values.get("email"),
        newPassword: values.get("newPassword"),
    }

    const parsedData = ResetPasswordSchema.safeParse(formValues)

    if (!parsedData.success) {
        return {
            success: false,
            error: parsedData.error.flatten().fieldErrors,
            message: null
        }
    }

    try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/v1/auth/resetPassword`, {
            method: "PUT",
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
            message: "Password was reset successfully",
        }

    } catch (error) {
        return {
            success: false,
            error: {},
            message: error as string || "Something went wrong",
        }
    }
}