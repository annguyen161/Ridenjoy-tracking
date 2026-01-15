import { createSlice } from '@reduxjs/toolkit'
import { NetInfoState } from '@react-native-community/netinfo'

const slice = createSlice({
  name: 'network',
  initialState: {
    isConnected: null,
    details: null,
    isInternetReachable: null,
    isWifiEnabled: undefined,
  } as NetInfoState,
  reducers: {
    storeNetInfo: (state, { payload }) => {
      return {
        ...state,
        ...payload,
      }
    },
  },
})

export const { storeNetInfo } = slice.actions

export default slice.reducer
