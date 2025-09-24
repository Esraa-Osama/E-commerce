"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { LoginFormPayload, loginFormSchema } from "@/schema/login.schema"
import { signIn } from "next-auth/react"
import { toast } from "sonner"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { Loader2Icon } from "lucide-react"
import Link from "next/link"

export default function LoginPage() {
  const form = useForm<LoginFormPayload>({
    defaultValues: {
      email: "",
      password: ""
    },
    resolver: zodResolver(loginFormSchema)
  })

  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)

  async function onSubmit(values: LoginFormPayload) {
    setIsLoading(true)
    try {
      const res = await signIn("credentials", {
        email: values.email,
        password: values.password,
        redirect: false,
        callbackUrl: "/"
      })
      if (res?.ok) {
        toast.success("Login Successfully", {
          position: "top-center",
        })
        router.push("/")
      } else {
        toast.error(res?.error || "Something went wrong", {
          position: "top-center",
        })
      }

    } catch (error) {
    } finally {
      setIsLoading(false)
    }
  }


  return (
    <section className="py-20 h-screen mt-10">
      <div className="max-w-2xl mx-auto shadow-xl px-3 py-2">
        <h1 className="text-3xl font-bold mb-8 text-center">Login</h1>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            {/******************************  Email Field  ******************************/}
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input placeholder="username@domain.com" {...field} type="text" />
                  </FormControl>
                  <FormMessage />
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
                    <Input placeholder="********" {...field} type="password" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button className="w-full bg-teal-500" type="submit" disabled={isLoading}>{isLoading && <Loader2Icon className="animate-spin" />}Login</Button>

            <Button className="bg-transparent underline text-center text-black hover:bg-transparent dark:text-white"><Link href={"/forgotpassword"}>Forgot Password!</Link></Button>
          </form>
        </Form>
      </div>
    </section>
  )
}