export const resetCodeFormState = {
  success: false,
  error: {},
  message: null
}

export type resetCodeFormStateType = {
  success: boolean,
  error: {
    resetCode?: string[],
  },
  message: string | null
}
