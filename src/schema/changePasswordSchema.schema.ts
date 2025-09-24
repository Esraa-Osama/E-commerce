import * as z from "zod"

export const ChangePasswordSchema = z.object({
  currentPassword: z
    .string()
    .nonempty({ message: "Current password required!" })
    .min(6, { message: "Current password must be at least 6 characters long" }),
  password: z
    .string()
    .nonempty({ message: "Password required!" })
    .min(6, { message: "Password must be at least 6 characters long" }),
  rePassword: z
    .string()
    .nonempty({ message: "repassword required!" })
    .min(6, { message: "repassword must be at least 6 characters long" }),

}).refine((data) => data.password === data.rePassword,
  { message: "Passwords don't match", path: ["rePassword"] })



export type ChangePasswordPayload = z.infer<typeof ChangePasswordSchema>
