import {
  BannerHomeType,
  GeneralResponse,
  HotspotType,
} from '../../../../@types/type'
import { Reaction } from '../../../screens/Home/components/PostHome'
import { api } from '../../api'
import { ApiRoutes } from '../../config'
import { ListHashtagType, ListNearbyPeopleType } from '../moment'

export type EventResponse = {
  content: Content
} & GeneralResponse

export type Content = {
  current_page: number
  data: ListEvents[]
  first_page_url: string
  from: number
  last_page: number
  last_page_url: string
  links: Link[]
  next_page_url: any
  path: string
  per_page: string
  prev_page_url: any
  to: number
  total: number
}

export type ListEvents = {
  id: string
  user_id: string
  events_name: string
  image: string
  description: string
  short_description: string
  start_time: string
  end_time: string
  status: number
  created_at: string
  updated_at: string
  user: User
  coordinates: number[][]
  is_register?: 0 | 1
  is_collected_point: 0 | 1
}

export type User = {
  id: string
  username: string
  bike_name: any
  email: string
  phone: string
  identification_number: any
  identification_type: string
  identification_image: any[]
  date_of_birth: any
  gender: string
  profile_image: string
  fcm_token: any
  is_phone_verified: number
  is_email_verified: number
  phone_verified_at: any
  email_verified_at: any
  is_active: number
  user_type: string
  remember_token: any
  deleted_at: any
  created_at: string
  updated_at: string
  wallet_balance: number
  loyalty_point: number
  ref_code: string
  referred_by: any
  login_hit_count: number
  is_temp_blocked: number
  temp_block_time: any
  current_distance: string
  reach_distance: string
  level: number
}

export type Link = {
  url?: string
  label: string
  active: boolean
}

export type PostComment = {
  id?: string
  post_community_id?: string
  parent_id?: any
  position?: number
  user_id?: string
  content?: string
  status?: number
  created_at?: string
  updated_at?: string
  users_liked?: any[]
  favorites_count?: number
  count_comment?: number
  is_like?: number
  comments_count?: number
  is_favorite?: boolean
  count_like: number | undefined
  users?: {
    id?: string
    username?: string
    bike_name?: any
    email?: string
    phone?: any
    identification_number?: any
    identification_type?: string
    identification_image?: any[]
    date_of_birth?: any
    gender?: string
    profile_image?: string
    fcm_token?: string
    is_phone_verified?: number
    is_email_verified?: number
    phone_verified_at?: any
    email_verified_at?: any
    is_active?: number
    user_type?: string
    remember_token?: any
    deleted_at?: any
    created_at?: string
    updated_at?: string
    wallet_balance?: number
    loyalty_point?: number
    ref_code?: string
    referred_by?: any
    login_hit_count?: number
    is_temp_blocked?: number
    temp_block_time?: any
    current_distance?: string
    reach_distance?: string
    level?: number
    current_position?: number[]
    j_coin?: number
  }
}

export type PostType = {
  id: string
  user_id: string
  title: string
  short_description: string
  content: string
  status: number
  created_at: string
  updated_at: string
  users_liked: any[]
  favorites_count: number
  comments_count: number
  is_favorite: number | undefined | Reaction
  tag: string
  images: string[]
  user: User
  post_comments: PostComment[]
  count_comment?: number
  is_like: number
  count_like: number
  tag_users?: Partial<ListNearbyPeopleType>
  hash_tag?: Partial<ListHashtagType>
  check_in_location?: [number, number]
  image_route: string
  name_check_in_location: string
  distance: number
  time: number
  mode: string
  is_show_location: 0 | 1
}

export type PostTypePerPage = {
  current_page: number
  data: PostType[]
  first_page_url: string
  from: number
  last_page: number
  last_page_url: string
  links: Link[]
  next_page_url: any
  path: string
  per_page: string
  prev_page_url: any
  to: number
  total: number
}

export type ToggleLikeResponse = {
  content: ToggleLikeType
} & GeneralResponse

export type ToggleLikeData = {
  id: string | undefined
  is_like: Reaction
}

export type ToggleLikeType = {
  id: string
  user_id: string
  title: string
  short_description: string
  content: string
  status: number
  created_at: string
  updated_at: string
  users_liked: any[]
  favorites_count: number
  comments_count: number
  is_favorite: boolean
  tag: string
  images: string[]
  check_in_location: string
  user: User
  is_like: number
}

export type PostCommentType = {
  content: string
  user_id: string
  post_community_id: string
  id: string
  updated_at: string
  created_at: string
}

export type PostCommentResponse = {
  content: PostCommentType
} & GeneralResponse

export type PostCommentData = {
  content: string
  post_community_id: string
}

export type PostResponse = {
  content: { current_page: number; data: PostType[] }
} & GeneralResponse

export type DetailPostResponse = {
  content: { hash_tag: ListHashtagType } & PostType
} & GeneralResponse

export type BannerHomeResponse = {
  content: BannerHomeType
} & GeneralResponse

export type HotspotResponse = {
  content: {
    data: HotspotType[]
    current_page: number
  }
} & GeneralResponse

export type DetailHotspotResponse = {
  content: HotspotType
} & GeneralResponse

export const discover = api.injectEndpoints({
  endpoints: (build) => ({
    events: build.query<EventResponse, boolean>({
      query: (logged) => ({
        url: logged ? ApiRoutes.EVENTS_CHECKUSER_SUBMIT : ApiRoutes.EVENTS,
      }),
      providesTags: ['event'],
      keepUnusedDataFor: 0,
    }),
    posts: build.query<PostResponse, { offset: number; limit: number }>({
      query: (data) => ({
        url: ApiRoutes.LIST_POSTS_LOGIN(data?.offset, data?.limit),
      }),
      providesTags: ['post'],
      keepUnusedDataFor: 120,
    }),
    toggleLikePost: build.mutation<ToggleLikeResponse, ToggleLikeData>({
      query: (data) => ({
        body: { is_like: data?.is_like },
        method: 'POST',
        url: ApiRoutes.TOGGLE_LIKE(data?.id as string),
      }),
      invalidatesTags: ['myPost', 'detailPost'],
    }),
    toggleLikeComment: build.mutation<ToggleLikeResponse, ToggleLikeData>({
      query: (data) => ({
        body: { is_like: data?.is_like },
        method: 'POST',
        url: ApiRoutes.TOGGLE_LIKE_COMMENT(data?.id as string),
      }),
    }),
    commentByPost: build.query<PostComment[], { id: string; logged: boolean }>({
      query: ({ id, logged }) => ({
        url: logged
          ? ApiRoutes.COMMENT_BY_POST_LOGIN(id)
          : ApiRoutes.COMMENT_BY_POST(id),
      }),
    }),
    postComment: build.mutation<PostCommentResponse, PostCommentData>({
      query: (data) => ({
        body: data,
        method: 'POST',
        url: ApiRoutes.POST_COMMENT,
      }),
      invalidatesTags: ['myPost', 'detailPost'],
    }),
    detailPost: build.query<
      DetailPostResponse,
      { idPost: string; logged: boolean }
    >({
      query: ({ idPost, logged }) => ({
        url: logged
          ? ApiRoutes.DETAIL_POST_LOGIN(idPost)
          : ApiRoutes.DETAIL_POST(idPost),
      }),
      providesTags: ['detailPost'],
    }),
    bannerHome: build.query<BannerHomeResponse, void>({
      query: () => ({
        url: ApiRoutes.BANNER_HOME,
      }),
    }),
    ad: build.query<BannerHomeResponse, void>({
      query: () => ({
        url: ApiRoutes.AD_HOME,
      }),
      keepUnusedDataFor: 0,
    }),
    hotspot: build.query<HotspotResponse, number>({
      query: (page) => ({
        url: ApiRoutes.HOTSPOT(page),
      }),
      keepUnusedDataFor: 120,
    }),
    detailHotspot: build.query<DetailHotspotResponse, string>({
      query: (idHotspot) => ({
        url: ApiRoutes.DETAIL_HOTSPOT(idHotspot),
      }),
    }),
  }),
  overrideExisting: false,
})

export const {
  useEventsQuery,
  usePostsQuery,
  useLazyPostsQuery,
  useToggleLikePostMutation,
  useToggleLikeCommentMutation,
  useLazyCommentByPostQuery,
  useCommentByPostQuery,
  usePostCommentMutation,
  useDetailPostQuery,
  useLazyDetailPostQuery,
  useBannerHomeQuery,
  useHotspotQuery,
  useAdQuery,
  useLazyDetailHotspotQuery,
} = discover
