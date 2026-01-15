import { api } from '../../api'
import { ApiRoutes } from '../../config'
import { GeneralResponse, UserDetail } from '../../../../@types/type'

export type ShareMomentResponse = {
  content: Content
} & GeneralResponse

export type Content = {
  title: string
  user_id: string
  images: string[]
  short_description: string
  content: string
  status: number
  users_liked: any[]
  tag: string
  id: string
  updated_at: string
  created_at: string
}

export type ListNearbyPeopleResponse = {
  content: ListNearbyPeopleType
} & GeneralResponse

export type ListNearbyPeopleType = {
  id: string
  username: string
  profile_image: string
  bike_name: any
  current_position: string
  distance: number
}[]

export type ListHashtagResponse = {
  content: ContentHashtag
} & GeneralResponse

export type Link = {
  url?: string
  label: string
  active: boolean
}

export type ListHashtagType = {
  id: string
  label: string
  created_at?: string
  updated_at?: string
  count_use_label?: number
}[]

export type ContentHashtag = {
  current_page: number
  data: ListHashtagType
  first_page_url: string
  from: number
  last_page: number
  last_page_url: string
  links: Link[]
  next_page_url: any
  path: string
  per_page: number
  prev_page_url: any
  to: number
  total: number
}

export const momentApi = api.injectEndpoints({
  endpoints: (build) => ({
    shareMoment: build.mutation<
      ShareMomentResponse,
      Partial<ShareMomentResponse>
    >({
      query: (data) => ({
        body: data,
        method: 'POST',
        headers: {
          'Content-Type': 'multipart/form-data;',
        },
        url: ApiRoutes.SHARE_MOMENT,
      }),
      invalidatesTags: ['post', 'myPost'],
    }),
    listNearbyPeople: build.query<ListNearbyPeopleResponse, void>({
      query: () => ({ url: ApiRoutes.LIST_NEARBY_PEOPLE }),
    }),
    listHashtag: build.query<ListHashtagResponse, void>({
      query: () => ({ url: ApiRoutes.HASHTAG }),
    }),
  }),
  overrideExisting: false,
})

export const {
  useShareMomentMutation,
  useListNearbyPeopleQuery,
  useListHashtagQuery,
} = momentApi
