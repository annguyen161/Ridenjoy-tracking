import { createSlice } from '@reduxjs/toolkit'
import { UserDetail } from '../../../@types/type'

const slice = createSlice({
  name: 'account',
  initialState: {
    token: undefined,
    loggedIn: false,
    profile: undefined,
    userNeedHelp: false,
    helpMe: false,
    firstVisit: false,
  } as AccountState,
  reducers: {
    storeDataAuth: (state, { payload }: AccountPayload) => {
      return {
        ...state,
        ...payload,
        loggedIn: true,
      } as AccountState
    },

    storeUserNeedHelp: (state, { payload }: AccountPayload) => {
      return {
        ...state,
        userNeedHelp: payload?.userNeedHelp,
      } as AccountState
    },

    storeHelpMe: (state, { payload }: AccountPayload) => {
      return {
        ...state,
        helpMe: payload?.helpMe,
      } as AccountState
    },

    logout: (state) => {
      return {
        token: undefined,
        loggedIn: false,
        profile: undefined,
        userNeedHelp: false,
        firstVisit: false,
      } as AccountState
    },

    storeVisit: (state) => {
      return {
        ...state,
        firstVisit: true,
      } as AccountState
    },
  },
})

export const {
  storeDataAuth,
  storeUserNeedHelp,
  logout,
  storeHelpMe,
  storeVisit,
} = slice.actions

export default slice.reducer

export type AccountState = {
  loggedIn: boolean
  profile?: any
  token?: string
  userNeedHelp?: boolean
  helpMe?: boolean
  firstVisit?: boolean
} & UserDetail

type AccountPayload = {
  payload: Partial<AccountState>
}
