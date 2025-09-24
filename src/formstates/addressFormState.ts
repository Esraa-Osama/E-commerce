export const addressFormState = {
  success: false,
  error: {
    cartId: [],
    details: [],
    phone: [],
    city: [],
    paymentMethod: []
  },
  message: null,
  callbackUrl: "",
  paymentMethod: null
}

export type AddressFormStateType = {
  success: boolean,
  error: {
    cartId?: string[]
    details?: string[]
    phone?: string[]
    city?: string[]
    paymentMethod?: string[]
  },
  message: string | null
  callbackUrl: string,
  paymentMethod: string | null
}


