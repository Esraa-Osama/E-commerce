import * as z from "zod"

export const UpdateUserDataSchema = z.object({
  name: z
    .string()
    .nonempty({ message: "Name is required" })
    .min(3, { message: "Name must be at least 3 characters long" }),
  email: z.email({ message: "Please enter a valid email address" }),
  phone: z
    .string()
    .nonempty({ message: "Phone is required" })
    .regex(/^(002|\+2)?01[0-25][0-9]{8}$/, { message: "Invalid egyptian phone number" }),


})

export type UpdateUserDataPayload = z.infer<typeof UpdateUserDataSchema>
