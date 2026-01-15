import { createSelector } from '@reduxjs/toolkit'
import { RootState } from '..'

export const serviceSelector = createSelector(
  (state: RootState) => state?.service,
  (service) => {
    return service
  }
)
