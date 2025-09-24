import { resetCodeFormStateType } from "@/formstates/resetcodeFormState";
import { ResetCodeSchema } from "@/schema/resetcodeSchema.schema";


export async function resetPasswordCode(resetCodeFormState: resetCodeFormStateType, values: FormData): Promise<resetCodeFormStateType> {

    const formValues = {
        resetCode: values.get("resetCode")
    }


    const parsedData = ResetCodeSchema.safeParse(formValues)

    if (!parsedData.success) {
        return {
            success: false,
            error: parsedData.error.flatten().fieldErrors,
            message: null
        }
    }

    try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/v1/auth/verifyResetCode`, {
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
            message: data.status,
        }

    } catch (error) {
        return {
            success: false,
            error: {},
            message: error as string || "Something went wrong",
        }

    }
}