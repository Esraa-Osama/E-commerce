import * as z from "zod"

export const ResetPasswordSchema = z.object({
  email: z.email({ message: "Please enter a valid email address" }),
  newPassword: z
    .string()
    .nonempty({ message: "New password is required!" })
    .min(6, { message: "New password must be at least 6 characters long" })
})


export type ResetPasswordPayload = z.infer<typeof ResetPasswordSchema>
