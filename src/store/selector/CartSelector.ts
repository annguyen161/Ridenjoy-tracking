import { createSelector } from '@reduxjs/toolkit'
import { RootState } from '..'

export const cartSelector = createSelector(
  (state: RootState) => state?.cart,
  (cart) => {
    return cart
  }
)
