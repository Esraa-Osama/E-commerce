import React from 'react'
import { Button } from '../ui/button'
import { useFormStatus } from 'react-dom'
import { Loader2Icon } from 'lucide-react'

export default function CustomButton({ children }: { children: React.ReactNode }) {
    const { pending } = useFormStatus()

    return (
        <Button className="w-full bg-teal-500" type="submit" disabled={pending}>{pending && <Loader2Icon className="animate-spin" />}{children}</Button>

    )
}

