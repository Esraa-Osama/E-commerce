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
import { updateUserData } from "@/apis/updateUserData.api"
import { updateUserDataFormState } from "@/formstates/updateUserDataFormState"
import { UpdateUserDataPayload } from "@/schema/updateUserDataSchema.schema"
import Link from "next/link"

export default function AccountPage() {
    const [action, formAction] = useFormState(updateUserData, updateUserDataFormState)
    const router = useRouter()

    const accountForm = useForm<UpdateUserDataPayload>({
        defaultValues: {
            name: "",
            email: "",
            phone: ""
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
                        Edit Your Profile
                    </h1>
                    <Button
                        asChild
                        type="button"
                        variant="outline"
                        className="text-teal-600 border-teal-600 hover:bg-teal-50"

                    >
                        <Link href={"/changepassword"}>Change Password</Link>
                    </Button>
                </div>
                <Form {...accountForm}>
                    <form action={formAction} className="space-y-8">
                        {/******************************  Name Field  ******************************/}
                        <FormField
                            control={accountForm.control}
                            name="name"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Name</FormLabel>
                                    <FormControl>
                                        <Input placeholder="username" {...field} type="text" />
                                    </FormControl>
                                    <FormMessage>{action.error?.name?.[0]}</FormMessage>
                                </FormItem>
                            )}
                        />
                        {/******************************  Email Field  ******************************/}
                        <FormField
                            control={accountForm.control}
                            name="email"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Email</FormLabel>
                                    <FormControl>
                                        <Input placeholder="username@domain.com" {...field} type="email" />
                                    </FormControl>
                                    <FormMessage>{action.error?.email?.[0]}</FormMessage>
                                </FormItem>
                            )}
                        />
                        {/******************************  Phone Field  ******************************/}
                        <FormField
                            control={accountForm.control}
                            name="phone"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Phone</FormLabel>
                                    <FormControl>
                                        <Input placeholder="01234567890" {...field} type="tel" />
                                    </FormControl>
                                    <FormMessage>{action.error?.phone?.[0]}</FormMessage>
                                </FormItem>
                            )}
                        />
                        <CustomButton>Save Changes</CustomButton>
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
