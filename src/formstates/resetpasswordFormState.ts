export const resetPasswordFormState = {
  success: false,
  error: {},
  message: null
}

export type resetPasswordFormStateType = {
  success: boolean,
  error: {
    email?: string[],
    newPassword?: string[],
  },
  message: string | null
}
