import { api } from '../../api'
import { ApiRoutes } from '../../config'
import { GeneralResponse, UserDetail } from '../../../../@types/type'

export type DataResendRegister = {
  email: string
}

export type DataSigIn = {
  password: string
  device_token?: string
  fcm_token?: string
  token?: string
  device_type?: string
  unique_id_device?: string
} & DataResendRegister

export type DataSignUp = {
  password: string
  username: string
} & DataResendRegister

export type DataVerifyOTP = {
  identity: string
  otp: string
}

export type ContentAuthType = {
  token: string
  is_active: 0 | 1
}

export type DataResetPasswordSendOtp = {
  identity: string
  identity_type: string
}

export type DataResetPasswordVerifyOtp = {
  identity_type: string
} & DataVerifyOTP

export type DataResetpassword = {
  password: string
  confirm_password: string
  _method: string
} & DataResetPasswordVerifyOtp

export type DataPassword = {
  old_password: string
  new_password: string
  confirm_password: string
}

type LoginResponse = {
  content: DataSigIn
} & GeneralResponse

type RegisterRespone = {
  content: ContentAuthType | null
} & GeneralResponse

type VerifyOTPResponse = {
  content: ContentAuthType | null
} & GeneralResponse

type ResetPasswordResponse = {
  content: ContentAuthType | null
} & GeneralResponse

type InfoUserResponse = {
  content: UserDetail
}

type SignInAppleData = {
  authorizationCode?: string | null
  identityToken?: string | null
  user?: string | null
  device_token?: string
}

type SignInAppleResponse = DataSigIn

type FavouriteSportsData = {
  favorite_sports: string[]
}

type DeleteAccountResponse = {
  content: null
} & GeneralResponse

type ChangePasswordResponse = {
  content: DataPassword
} & GeneralResponse

export const authApi = api.injectEndpoints({
  endpoints: (build) => ({
    login: build.mutation<LoginResponse, DataSigIn>({
      query: ({
        email,
        password,
        fcm_token,
        device_type,
        unique_id_device,
      }) => ({
        body: {
          email_or_phone: email,
          password,
          fcm_token,
          device_type,
          unique_id_device,
        },
        method: 'POST',
        url: ApiRoutes.SIGN_IN,
      }),
      invalidatesTags: ['post', 'info'],
    }),

    register: build.mutation<RegisterRespone, DataSignUp>({
      query: ({ username, email, password }) => ({
        body: {
          username: username,
          email: email,
          password,
        },
        method: 'POST',
        url: ApiRoutes.REGISTER,
      }),
    }),

    resendRegister: build.mutation<RegisterRespone, DataResendRegister>({
      query: ({ email }) => ({
        body: {
          email: email,
        },
        method: 'POST',
        url: ApiRoutes.RESEND_REGISTER,
      }),
    }),

    getInfo: build.query<InfoUserResponse, void>({
      query: () => `${ApiRoutes.USER_DETAIL}`,
      providesTags: ['profile', 'info'],
      keepUnusedDataFor: 0,
    }),

    verifyOtp: build.mutation<VerifyOTPResponse, DataVerifyOTP>({
      query: ({ identity, otp }) => ({
        body: {
          identity,
          otp,
        },
        method: 'POST',
        url: ApiRoutes.VERIFICATION,
      }),
    }),

    resetPasswordSendOtp: build.mutation<
      ResetPasswordResponse,
      DataResetPasswordSendOtp
    >({
      query: ({ identity, identity_type }) => ({
        body: {
          identity,
          identity_type,
        },
        method: 'POST',
        url: ApiRoutes.RESET_PASSWORD_SEND_OTP,
      }),
    }),

    resetPasswordVerifyOtp: build.mutation<
      ResetPasswordResponse,
      DataResetPasswordVerifyOtp
    >({
      query: ({ identity, otp, identity_type }) => ({
        body: {
          identity,
          otp,
          identity_type,
        },
        method: 'POST',
        url: ApiRoutes.RESET_PASSWORD_VERIFY_OTP,
      }),
    }),

    resetPassword: build.mutation<ResetPasswordResponse, DataResetpassword>({
      query: ({
        identity,
        otp,
        identity_type,
        confirm_password,
        password,
      }) => ({
        body: {
          identity,
          otp,
          identity_type,
          password,
          confirm_password,
          _method: 'PUT',
        },
        method: 'POST',
        url: ApiRoutes.RESET_PASSWORD,
      }),
    }),

    appleSignIn: build.mutation<SignInAppleResponse, SignInAppleData>({
      query: ({ authorizationCode, identityToken, user, device_token }) => ({
        body: {
          credentials: {
            authorizationCode,
            identityToken,
            user,
          },
          fcm_token: device_token,
        },
        method: 'POST',
        url: ApiRoutes.APPLE_SIGN_IN,
      }),
    }),

    submitFavouriteSport: build.mutation<
      FavouriteSportsData,
      FavouriteSportsData
    >({
      query: (data) => ({
        body: { favorite_sports: data?.favorite_sports, _method: 'PUT' },
        method: 'POST',

        url: ApiRoutes.ADD_SPORT,
      }),
    }),

    deleteAccount: build.mutation<DeleteAccountResponse, void>({
      query: (data) => ({
        body: data,
        method: 'PUT',
        url: ApiRoutes.DELETE_ACCOUNT,
      }),
      invalidatesTags: ['info'],
    }),

    changePassword: build.mutation<ChangePasswordResponse, DataPassword>({
      query: (data) => ({
        body: data,
        method: 'POST',
        url: ApiRoutes.CHANGE_PASSWORD,
      }),
      invalidatesTags: ['info'],
    }),
  }),

  overrideExisting: false,
})

export const {
  useLoginMutation,
  useRegisterMutation,
  useGetInfoQuery,
  useVerifyOtpMutation,
  useResetPasswordSendOtpMutation,
  useResetPasswordVerifyOtpMutation,
  useResetPasswordMutation,
  useAppleSignInMutation,
  useResendRegisterMutation,
  useSubmitFavouriteSportMutation,
  useDeleteAccountMutation,
  useChangePasswordMutation,
} = authApi
