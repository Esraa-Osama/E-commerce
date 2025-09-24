"use client"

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
import { toast } from "sonner"
import { useRouter } from "next/navigation"
import { useFormState } from "react-dom"
import { useEffect } from "react"
import { AddressFormPayload } from "@/schema/address.schema"
import { addressFormState } from "@/formstates/addressFormState"
import { handlePaymant } from "@/apis/order.api"
import { useCart } from "@/context/CartContext"
import {
  RadioGroup,
  RadioGroupItem,
} from "@/components/ui/radio-group"
import { Loader2Icon } from "lucide-react"


export default function CheckoutPage() {
  const [action, formAction] = useFormState(handlePaymant, addressFormState)
  const form = useForm<AddressFormPayload>({
    defaultValues: {
      cartId: "",
      details: "",
      phone: "",
      city: "",
      paymentMethod: "cash"
    },
  })

  const router = useRouter()
  const { cartDetails, setCartDetails } = useCart()


  useEffect(() => {
    if (action) {
      if (!action.success && action.message) {
        toast.error(action.message, {
          position: "top-center"
        })
        router.push(action.callbackUrl)
      }

      if (action.success && action.message) {
        if (action.paymentMethod === "cash") {
          toast.success(action.message, {
            position: "top-center"
          })
          setCartDetails(null)
          router.push(action.callbackUrl)
        } else {
          router.push(action.callbackUrl)
        }

      }
    }
  }, [action, router, setCartDetails])


  useEffect(() => {
    if (cartDetails) {
      form.setValue("cartId", cartDetails.cartId)
    }
  }, [cartDetails, form])


  return (
    <section className="py-20">
      <div className="max-w-2xl mx-auto shadow-xl px-3 py-2">
        <h1 className="text-3xl font-bold mb-8 text-center">Billing Details</h1>
        <Form {...form}>
          <form action={formAction} className="space-y-8">
            {/******************************  CartId Field  ******************************/}
            <FormField
              control={form.control}
              name="cartId"
              render={({ field }) => (
                <FormItem hidden>
                  <FormLabel>Cart ID</FormLabel>
                  <FormControl>
                    <Input {...field} value={cartDetails?.cartId} />
                  </FormControl>
                  <FormMessage>
                  </FormMessage>
                </FormItem>
              )}
            />
            {/******************************  Name Field  ******************************/}
            <FormField
              control={form.control}
              name="details"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Address Details</FormLabel>
                  <FormControl>
                    <Input placeholder="Address Details" {...field} type="text" />
                  </FormControl>
                  <FormMessage>
                    {action.error?.details?.[0]}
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
                    <Input placeholder="Phone" {...field} type="tel" />
                  </FormControl>
                  <FormMessage>
                    {action.error?.phone?.[0]}
                  </FormMessage>
                </FormItem>
              )}
            />
            {/******************************  City Field  ******************************/}
            <FormField
              control={form.control}
              name="city"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>City</FormLabel>
                  <FormControl>
                    <Input placeholder="City" {...field} type="text" />
                  </FormControl>
                  <FormMessage>
                    {action.error?.city?.[0]}
                  </FormMessage>
                </FormItem>
              )}
            />
            {/******************************  Payment Method Field  ******************************/}
            <FormField
              control={form.control}
              name="paymentMethod"
              render={({ field }) => (
                <FormItem className="space-y-3">
                  <FormLabel>Payment Method</FormLabel>
                  <FormControl>
                    <RadioGroup
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      name={field.name}
                      className="flex flex-col"
                    >
                      <FormItem className="flex items-center gap-3">
                        <FormControl>
                          <RadioGroupItem value="cash" />
                        </FormControl>
                        <FormLabel className="font-normal">
                          Cash
                        </FormLabel>
                      </FormItem>
                      <FormItem className="flex items-center gap-3">
                        <FormControl>
                          <RadioGroupItem value="card" />
                        </FormControl>
                        <FormLabel className="font-normal">
                          Card
                        </FormLabel>
                      </FormItem>

                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button className="w-full bg-teal-500 cursor-pointer" type="submit" disabled={form.formState.isSubmitting}>{form.formState.isSubmitting && <Loader2Icon className="animate-spin" />}Place Order</Button>
          </form>
        </Form>
      </div>
    </section>
  )
}


























