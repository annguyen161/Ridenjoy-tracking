import { createSelector } from '@reduxjs/toolkit'
import { RootState } from '..'

export const accountSelector = createSelector(
  (state: RootState) => state?.account,
  (account) => {
    return account
  }
)
