"use client"

import { useForm } from "react-hook-form"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { toast } from "sonner"
import { useRouter } from "next/navigation"
import { useFormState } from "react-dom"
import { useEffect } from "react"
import CustomButton from "@/components/shared/CustomButton"
import { resetCodeFormState } from "@/formstates/resetcodeFormState"
import { resetPasswordCode } from "@/apis/resetpasswordcode.api"
import { ResetCodePayload } from "@/schema/resetcodeSchema.schema"


export default function ResetPasswordCodePage() {
  const [action, formAction] = useFormState(resetPasswordCode, resetCodeFormState)
  const form = useForm<ResetCodePayload>({
    defaultValues: {
      resetCode: "",
    }
  })

  const router = useRouter()

  useEffect(() => {
    if (action) {
      if (!action.success && action.message) {
        toast.error(action.message, {
          position: "top-center"
        })
      }

      if (action.success && action.message) {
        toast.success(action.message, {
          position: "top-center"
        })
        router.push("/resetpassword")
      }
    }
  }, [action, router])


  return (
    <section className="py-20">
      <div className="max-w-2xl mx-auto shadow-xl px-3 py-2">
        <h1 className="text-3xl font-bold mb-8 text-center">Reset Password Code</h1>
        <Form {...form}>
          <form action={formAction} className="space-y-8">
            <FormField
              control={form.control}
              name="resetCode"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Reset Code</FormLabel>
                  <FormControl>
                    <Input placeholder="123456" {...field} type="number" />
                  </FormControl>
                  <FormMessage>
                    {action?.error?.resetCode?.[0]}
                  </FormMessage>
                </FormItem>
              )}
            />

            <CustomButton>verify</CustomButton>
          </form>
        </Form>
      </div>
    </section>
  )
}