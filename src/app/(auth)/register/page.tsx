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
import { RegisterFormPayload } from "@/schema/register.schema"
import { handleRegister } from "@/apis/register.api"
import { useFormState } from "react-dom"
import { useEffect } from "react"
import { formState } from "@/formstates/formState"
import CustomButton from "@/components/shared/CustomButton"

export default function RegisterPage() {
  const [action, formAction] = useFormState(handleRegister, formState)
  const form = useForm<RegisterFormPayload>({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      phone: ""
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
        <h1 className="text-3xl font-bold mb-8 text-center">Register</h1>
        <Form {...form}>
          <form action={formAction} className="space-y-8">
            {/******************************  Name Field  ******************************/}
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Name</FormLabel>
                  <FormControl>
                    <Input placeholder="username" {...field} type="text" />
                  </FormControl>
                  <FormMessage>
                    {action.error?.name?.[0]}
                  </FormMessage>
                </FormItem>
              )}
            />
            {/******************************  Email Field  ******************************/}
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
                    {action.error?.email?.[0]}
                  </FormMessage>
                </FormItem>
              )}
            />
            {/******************************  Password Field  ******************************/}
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <FormControl>
                    <Input placeholder="********" {...field} type="password" autoComplete="off" />
                  </FormControl>
                  <FormMessage>
                    {action.error?.password?.[0]}
                  </FormMessage>
                </FormItem>
              )}
            />
            {/******************************  Repassword Field  ******************************/}
            <FormField
              control={form.control}
              name="rePassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>repassword</FormLabel>
                  <FormControl>
                    <Input placeholder="********" {...field} type="password" autoComplete="off" />
                  </FormControl>
                  <FormMessage>
                    {action.error?.rePassword?.[0]}
                  </FormMessage>
                </FormItem>
              )}
            />
            {/******************************  phone Field  ******************************/}
            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Phone</FormLabel>
                  <FormControl>
                    <Input placeholder="01234567890" {...field} type="tel" />
                  </FormControl>
                  <FormMessage>
                    {action.error?.phone?.[0]}
                  </FormMessage>
                </FormItem>
              )}
            />
            <CustomButton>Register</CustomButton>
          </form>
        </Form>
      </div>
    </section>
  )
}