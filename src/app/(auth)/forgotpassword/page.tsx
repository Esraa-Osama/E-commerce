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
import { forgotPasswordFormState } from "@/formstates/forgotpasswordFormState"
import { ForgotPasswordPayload } from "@/schema/forgotpasswordSchema.schema"
import { forgotPassword } from "@/apis/forgotpassword.api"

export default function ForgotPasswordPage() {
  const [action, formAction] = useFormState(forgotPassword, forgotPasswordFormState)
  const form = useForm<ForgotPasswordPayload>({
    defaultValues: {
      email: "",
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
        router.push("/resetpasswordcode")
      }
    }
  }, [action, router])

  return (
    <section className="py-20">
      <div className="max-w-2xl mx-auto shadow-xl px-3 py-2">
        <h1 className="text-3xl font-bold mb-8 text-center">Forgot Password</h1>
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

            <CustomButton>Send Reset Code</CustomButton>
          </form>
        </Form>
      </div>
    </section>
  )
}