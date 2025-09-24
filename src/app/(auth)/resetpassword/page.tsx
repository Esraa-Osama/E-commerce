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
import { resetPassword } from "@/apis/resetpassword.api"
import { resetPasswordFormState } from "@/formstates/resetpasswordFormState"
import { ResetPasswordPayload } from "@/schema/resetpasswordSchema.schema"


export default function ResetPasswordPage() {
  const [action, formAction] = useFormState(resetPassword, resetPasswordFormState)
  const form = useForm<ResetPasswordPayload>({
    defaultValues: {
      email: "",
      newPassword: ""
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
        router.push("/login")
      }
    }
  }, [action, router])

  return (
    <section className="py-20">
      <div className="max-w-2xl mx-auto shadow-xl px-3 py-2">
        <h1 className="text-3xl font-bold mb-8 text-center">Reset Password</h1>
        <Form {...form}>
          <form action={formAction} className="space-y-8">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input placeholder="username@domain.com" {...field} type="email" />
                  </FormControl>
                  <FormMessage>
                    {action?.error?.email?.[0]}
                  </FormMessage>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="newPassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>New Password</FormLabel>
                  <FormControl>
                    <Input placeholder="********" {...field} type="password" />
                  </FormControl>
                  <FormMessage>
                    {action?.error?.newPassword?.[0]}
                  </FormMessage>
                </FormItem>
              )}
            />
            <CustomButton>Confirm</CustomButton>
          </form>
        </Form>
      </div>
    </section>
  )
}