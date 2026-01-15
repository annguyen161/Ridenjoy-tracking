import { createSlice } from '@reduxjs/toolkit'
import { POIType } from '../../../@types/type'

const service = createSlice({
  name: 'service',
  initialState: {
    data: [],
  } as ServiceType,
  reducers: {
    storeAedLocation: (_, { payload }: ServicePayload) => {
      return {
        data: payload?.data,
      } as ServiceType
    },
  },
})

export const { storeAedLocation } = service.actions

export type ServiceType = {
  data: POIType[]
}

export default service.reducer

type ServicePayload = {
  payload: Partial<ServiceType>
}
