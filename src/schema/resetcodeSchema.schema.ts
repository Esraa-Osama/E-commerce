import * as z from "zod"

export const ResetCodeSchema = z.object({
  resetCode: z.string().regex(/^\d+$/, "Code must be numbers only"),
})


export type ResetCodePayload = z.infer<typeof ResetCodeSchema>
