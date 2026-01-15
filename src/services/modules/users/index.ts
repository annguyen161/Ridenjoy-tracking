import { GeneralResponse } from '../../../../@types/type'
import { api } from '../../api'
import { ApiRoutes } from '../../config'

export type User = {
  id: number
  name: string
}

type UpdateLastLoginLogoutResponse = {
  content: null
} & GeneralResponse

export const userApi = api.injectEndpoints({
  endpoints: (build) => ({
    fetchOne: build.query<User, string>({
      query: (id) => `/users/${id}`,
    }),
    updateLastLogin: build.mutation<UpdateLastLoginLogoutResponse, void>({
      query: () => ({
        url: ApiRoutes.LAST_LOGIN,
        method: 'PUT',
      }),
    }),
    updateLastLogout: build.mutation<UpdateLastLoginLogoutResponse, void>({
      query: () => ({
        url: ApiRoutes.LAST_LOGOUT,
        method: 'PUT',
      }),
    }),
  }),
  overrideExisting: false,
})

export const {
  useLazyFetchOneQuery,
  useUpdateLastLoginMutation,
  useUpdateLastLogoutMutation,
} = userApi
