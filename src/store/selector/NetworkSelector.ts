import { createSelector } from '@reduxjs/toolkit'
import { RootState } from '..'

export const networkSelector = createSelector(
  (state: RootState) => state?.network,
  (network) => {
    return network
  }
)
