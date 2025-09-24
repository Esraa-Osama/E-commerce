"use client"

import { useForm } from "react-hook-form"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { useEffect } from "react"
import { useFormState } from "react-dom"
import { toast } from "sonner"
import { useRouter } from "next/navigation"
import CustomButton from "@/components/shared/CustomButton"
import { changePassword } from "@/apis/changePaassword.api"
import { changePasswordFormState } from "@/formstates/changePasswordFormState"
import { ChangePasswordPayload } from "@/schema/changePasswordSchema.schema"
import Link from "next/link"

export default function ChangePasswordPage() {
    const [action, formAction] = useFormState(changePassword, changePasswordFormState)
    const router = useRouter()

    const passwordForm = useForm<ChangePasswordPayload>({
        defaultValues: {
            currentPassword: "",
            password: "",
            rePassword: ""
        },
    })

    useEffect(() => {
        if (action) {
            if (!action.success && action.message) {
                toast.error(action.message, { position: "top-center" })
            }

            if (action.success && action.message) {
                toast.success(action.message, { position: "top-center" })
                router.push("/")
            }
        }
    }, [action, router])

    return (
        <section className="py-20">
            <div className="max-w-2xl mx-auto shadow-xl px-6 py-8 rounded-2xl bg-white dark:bg-zinc-800">
                <div className="flex justify-between">
                    <h1 className="text-3xl font-bold mb-8 text-center text-teal-500">
                        Change Password
                    </h1>
                    <Button
                        asChild
                        type="button"
                        variant="outline"
                        className="text-gray-600 border-gray-400 hover:bg-gray-50"

                    >
                        <Link href={"/account"}>Back to Profile</Link>
                    </Button>
                </div>
                <Form {...passwordForm}>
                    <form action={formAction} className="space-y-8">
                        {/******************************  Current Password Field  ******************************/}
                        <FormField
                            control={passwordForm.control}
                            name="currentPassword"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Current Password</FormLabel>
                                    <FormControl>
                                        <Input placeholder="********" {...field} type="password" />
                                    </FormControl>
                                    <FormMessage>{action.error?.currentPassword?.[0]}</FormMessage>
                                </FormItem>
                            )}
                        />
                        {/******************************  New Password Field  ******************************/}
                        <FormField
                            control={passwordForm.control}
                            name="password"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>New Password</FormLabel>
                                    <FormControl>
                                        <Input placeholder="********" {...field} type="password" />
                                    </FormControl>
                                    <FormMessage>{action.error?.password?.[0]}</FormMessage>
                                </FormItem>
                            )}
                        />
                        {/******************************  Repassword Field  ******************************/}
                        <FormField
                            control={passwordForm.control}
                            name="rePassword"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Re-Password</FormLabel>
                                    <FormControl>
                                        <Input placeholder="********" {...field} type="password" />
                                    </FormControl>
                                    <FormMessage>{action.error?.rePassword?.[0]}</FormMessage>
                                </FormItem>
                            )}
                        />

                        <CustomButton>Update Password</CustomButton>
                        <Button
                            asChild
                            type="button"
                            variant="outline"
                            className="text-gray-600 dark:text-white border-gray-400 hover:bg-gray-50 w-full"

                        >
                            <Link href={"/"}>Cancel</Link>
                        </Button>
                    </form>
                </Form>

            </div>
        </section>
    )
}
