"use client"
import { Mail, Phone } from 'lucide-react'
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useForm } from 'react-hook-form'

export default function ContactPage() {
  const form = useForm({
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      message: ""
    }
  })

  function onSubmit() {
    return
  }

  return (
    <section className='py-20'>
      <div className="container mx-auto">
        <div className='grid grid-cols-1 md:grid-cols-3 gap-20'>
          <div className='col-span-1'>
            <div className='border-b-2 border-gray-400'>
              <div className='flex items-center gap-2 mb-5'>
                <div className='w-[2.5rem] h-[2.5rem] rounded-full bg-teal-500 flex justify-center items-center'>
                  <Phone className='text-white' />
                </div>
                <h2 className='font-semibold text-lg'>Contact Us</h2>
              </div>
              <p className='mb-5'>We are available 24/7, 7 days a week.</p>
              <p className='mb-5'>Phone: +8801611112222</p>
            </div>

            <div>
              <div className='flex items-center gap-2 mb-5 mt-5'>
                <div className='w-[2.5rem] h-[2.5rem] rounded-full bg-teal-500 flex justify-center items-center'>
                  <Mail className='text-white' />
                </div>
                <h2 className='font-semibold text-lg'>Write To Us</h2>
              </div>
              <p className='mb-5'>Fill out our form and we will contact you within 24 hours.</p>
              <p className='mb-5'>Emails: customer@exclusive.com</p>
              <p className='mb-5'>Emails: support@exclusive.com</p>
            </div>
          </div>


          <div className='col-span-2'>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">

                <div className='flex justify-between gap-4'>
                  {/******************************  Name Field  ******************************/}
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <Input className='bg-gray-100' placeholder="Your Name" {...field} type="text" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  {/******************************  Email Field  ******************************/}
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <Input className='bg-gray-100' placeholder="Your Email" {...field} type="text" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  {/******************************  Phone Field  ******************************/}
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormControl>
                          <Input className='bg-gray-100' placeholder="Your Phone" {...field} type="tel" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                {/******************************  Message Field  ******************************/}
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Textarea className='bg-gray-100 h-[20rem]' placeholder="Your Message" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button className="ms-auto bg-teal-500 px-6 block" type="submit">Send Message</Button>

              </form>
            </Form>
          </div>
        </div>
      </div>
    </section>
  )
}
