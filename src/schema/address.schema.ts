import * as z from "zod"

export const addressFormSchema = z.object({
  cartId: z
    .string()
    .nonempty({ message: "Cart id is required" }),
  details: z
    .string()
    .nonempty({ message: "Address is required" })
    .min(3, { message: "Address must be at least 3 characters long" }),
  phone: z
    .string()
    .nonempty({ message: "Phone is required" })
    .regex(/^(002|\+2)?01[0-25][0-9]{8}$/, { message: "Invalid egyptian phone number" }),
  city: z
    .string()
    .nonempty({ message: "City is required" })
    .min(3, { message: "City must be at least 3 characters long" }),
  paymentMethod: z
    .enum(["cash", "card"], { message: "payment method is required" })
})



export type AddressFormPayload = z.infer<typeof addressFormSchema>
