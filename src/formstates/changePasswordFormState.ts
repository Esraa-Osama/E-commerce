export const changePasswordFormState = {
  success: false,
  error: {},
  message: null
}

export type changePasswordFormStateType = {
  success: boolean,
  error: {
    currentPassword?: string[],
    password?: string[],
    rePassword?: string[],
  },
  message: string | null
}
