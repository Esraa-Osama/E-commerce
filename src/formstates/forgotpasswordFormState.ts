export const forgotPasswordFormState = {
  success: false,
  error: {},
  message: null
}

export type forgotPasswordFormStateType = {
  success: boolean,
  error: {
    email?: string[],
  },
  message: string | null
}
