"use server"
import { AddressFormStateType } from "@/formstates/addressFormState";
import { getUserToken } from "@/lib/server-utils";
import { addressFormSchema } from "@/schema/address.schema";


export async function handlePaymant(addressFormState: AddressFormStateType, values: FormData): Promise<AddressFormStateType> {

    const addressFormValues = {
        details: values.get("details"),
        phone: values.get("phone"),
        city: values.get("city")
    }

    const cartId = values.get("cartId")
    const paymentMethod = values.get("paymentMethod") as string | null



    const parsedData = addressFormSchema.safeParse({ ...addressFormValues, cartId, paymentMethod })
    if (!parsedData.success) {
        return {
            success: false,
            error: parsedData.error?.flatten().fieldErrors,
            message: null,
            callbackUrl: "",
            paymentMethod: null
        }
    }

    try {
        const token = await getUserToken()
        const res = await fetch(`${process.env.API_BASE_URL}/api/v1/orders/${paymentMethod === "cash" ? cartId : `checkout-session/${cartId}?url=${process.env.NEXTAUTH_URL}`}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                token: token as string
            },
            body: JSON.stringify({
                shippingAddress: addressFormValues
            })
        })
        const data = await res.json()

        if (!res.ok) {
            return {
                success: false,
                error: {},
                message: data.message || "Failed to place order",
                callbackUrl: "/cart",
                paymentMethod: paymentMethod
            }
        }


        return {
            success: true,
            error: {},
            message: data.message || "Order placed successfully",
            callbackUrl: paymentMethod === "cash" ? "/allorders" : data.session.url,
            paymentMethod: paymentMethod
        }


    } catch (error) {
        return {
            success: false,
            error: {},
            message: error as string || "Something went wrong",
            callbackUrl: "/cart",
            paymentMethod: paymentMethod
        }
    }

}