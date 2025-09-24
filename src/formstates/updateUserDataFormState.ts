export const updateUserDataFormState = {
  success: false,
  error: {},
  message: null
}

export type updateUserDataFormStateType = {
  success: boolean,
  error: {
    name?: string[],
    email?: string[],
    phone?: string[]
  },
  message: string | null
}
