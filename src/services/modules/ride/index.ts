import { api } from '../../api'
import { ApiRoutes } from '../../config'
import {
  GeneralResponse,
  POIListType,
  POIType,
  SaveDistanceType,
} from '../../../../@types/type'
import { SOS } from '../../../screens/Ride/RideScreen'
import { LatLng } from 'react-native-maps'

export type DataDistance = {
  status: string
  time: string
  coordinates_key?: string
  coordinates: [number, number][]
  distance?: number
  point?: number
  is_complete?: 0 | 1
  mode?: string
  avg_speed?: number
  co2?: number
}

type SaveDistanceResponse = {
  content: SaveDistanceType
} & GeneralResponse

export type DataSaveSearchLocation = {
  keyword: string
  found: number
}

type SetSOSResponse = {
  content: { is_sos: SOS }
} & GeneralResponse

export type TitleReport = {
  id: string
  name: string
  description?: string
  icon: string
  created_at: string
  updated_at: string
  key_name: string
}

export type TitleReportResponse = {
  content: TitleReport[]
} & GeneralResponse

export type PostReportData = {
  key_name: string
  image: string
  detail: string
  coordinates: string
  user_id: string
  id: string
  updated_at: string
  created_at: string
}

export type PostReportResponse = {
  content: PostReportData[]
} & GeneralResponse

export type Titles = {
  id: string
  name: string
  icon: string
  key_name: string
}

export type Users = {
  id: string
  username: string
  profile_image: string
}

export type ListReportType = {
  id: string
  title_reports_id: string
  image: string
  detail: string
  coordinates: number[]
  created_at: string
  updated_at: string
  user_id: string
  titles: Titles
  users: Users
}

export type ListReportResponse = {
  content: ListReportType[]
} & GeneralResponse

type SaveSearchLocationResponse = {
  content: null
} & GeneralResponse

type POIListResponse = {
  content: POIListType
} & GeneralResponse

type WeatherResponse = {
  latitude: number
  longitude: number
  generationtime_ms: number
  utc_offset_seconds: number
  timezone: string
  timezone_abbreviation: string
  elevation: number
  current_units: {
    time: string
    interval: string
    temperature_2m: string
  }
  current: {
    time: string
    interval: number
    temperature_2m: number
  }
}

export type DetailReportType = {
  id: string
  title_reports_id: string
  image: string
  detail: string
  coordinates: number[]
  created_at: string
  updated_at: string
  user_id: string
  is_verify: number
  is_active: number
  key_name: string
  titles: {
    id: string
    key_name: string
  }
}

export type DetailReportResponse = {
  content: DetailReportType
} & GeneralResponse

export type DetailPoiResponse = {
  content: POIType
} & GeneralResponse

export const rideApi = api.injectEndpoints({
  endpoints: (build) => ({
    saveDistance: build.mutation<SaveDistanceResponse, DataDistance>({
      query: (data) => ({
        body: data,
        method: 'POST',
        url: ApiRoutes.SAVE_DISTANCE,
      }),
    }),
    setSOS: build.mutation<SetSOSResponse, { is_sos: SOS; user_id: string }>({
      query: (data) => ({
        body: data,
        method: 'POST',
        url: ApiRoutes.SET_SOS,
      }),
    }),
    titleReport: build.query<TitleReportResponse, void>({
      query: () => ApiRoutes.TITLE_REPORT,
    }),
    listReport: build.query<ListReportResponse, void>({
      query: () => ApiRoutes.LIST_REPORT,
      providesTags: ['report'],
    }),
    detailReport: build.query<DetailReportResponse, string>({
      query: (id) => ApiRoutes.DETAIL_REPORT(id),
    }),
    postReport: build.mutation<PostReportResponse, PostReportData>({
      query: (data) => ({
        body: data,
        method: 'POST',
        headers: {
          'Content-Type': 'multipart/form-data;',
        },
        url: ApiRoutes.POST_REPORT,
      }),
      invalidatesTags: ['report'],
    }),
    saveSearchLocation: build.mutation<
      SaveSearchLocationResponse,
      DataSaveSearchLocation
    >({
      query: (data) => ({
        body: data,
        method: 'POST',
        url: ApiRoutes.SAVE_SEARCH_LOCATION,
      }),
    }),
    poiList: build.query<POIListResponse, void>({
      query: () => ApiRoutes.POI,
    }),
    detailPoi: build.query<DetailPoiResponse, string>({
      query: (idPoi) => ({
        url: ApiRoutes.DETAIL_POI(idPoi),
      }),
    }),
    getWeather: build.query<WeatherResponse, LatLng>({
      query: ({ latitude, longitude }) =>
        ApiRoutes.WEATHER(latitude, longitude),
    }),
  }),
  overrideExisting: false,
})

export const {
  useSaveDistanceMutation,
  useSetSOSMutation,
  useLazyTitleReportQuery,
  usePostReportMutation,
  useListReportQuery,
  useSaveSearchLocationMutation,
  usePoiListQuery,
  useGetWeatherQuery,
  useLazyDetailReportQuery,
  useLazyDetailPoiQuery,
} = rideApi
