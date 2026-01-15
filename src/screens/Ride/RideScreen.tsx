// import React, {
//   ReactElement,
//   useCallback,
//   useEffect,
//   useRef,
//   useState,
// } from 'react'
// import {
//   View,
//   ActivityIndicator,
//   TouchableOpacity,
//   Keyboard,
//   Image,
//   Pressable,
//   AppState,
// } from 'react-native'
// import { Box, Center, HStack, VStack } from 'native-base'
// import Mapbox from '@rnmapbox/maps'
// import { Feature, GeoJsonProperties, Geometry } from 'geojson'
// import { useTranslation } from 'react-i18next'
// import { useMutation, useQuery } from '@apollo/client'
// import { useDispatch, useSelector } from 'react-redux'
// import Sound from 'react-native-sound'
// import { Button, ScrollView, Text } from '../../components'
// import {
//   LocationIcon,
//   GoBackFilled,
//   SosIcon,
//   CameraRideIcon,
//   DirectionIcon,
//   CloudyIcon,
//   PointA,
//   PointB,
//   PointC,
//   PointD,
//   PointE,
//   PointF,
//   PointG,
//   PointH,
//   PointI,
//   GoBack,
// } from '../../theme/svgs'
// import { RootStackScreenProps } from '../../..//@types/navigation'
// import {
//   RouteStepDetail,
//   RouteStepType,
//   SearchLocationType,
//   ResponseUserOnMaps,
//   RouteFeatureType,
//   SaveDistanceType,
// } from '../../../@types/type'
// import { Colors } from '../../theme/Variables'
// import {
//   height_screen,
//   scaleH,
//   scaleW,
//   width_screen,
// } from '../../ultis/Dimensions'
// import { showToastError, showToastInfo } from '../../ultis/toastUtil'
// import { ItemSearchLocation } from './components/ItemSearchLocation'
// import { ApiRoutes } from '../../services/config'
// import {
//   calculateDistanceRealtime,
//   calculateIntermediatePoints,
//   calculateDistanceRealtimeInMeter,
// } from '../../ultis/MathUtils'
// import { ItemOptionRoute } from './components/ItemOptionRoute'
// import { InputSearchRide } from './components/InputSearchRide'
// import { ModalRun } from './components/ModalRun'
// import {
//   useSaveDistanceMutation,
//   useSetSOSMutation,
//   useServiceQuery,
//   useListReportQuery,
//   ListReportType,
// } from '../../services/modules/ride'
// import { formatDayTime } from '../../ultis/formatUtils'
// import { accountSelector } from '../../store/selector/AccountSelector'
// import { mutationUpdate, queryUsersOnMap } from '../../services/graphql'
// import useTheme from '../../hooks/useTheme'
// import { DetailShopBottomSheet } from './components/DetailShopBottomSheet'
// import { Injured } from '../../theme/svgs/Injured'
// import Geolocation from 'react-native-geolocation-service'
// import { BannerSOS } from './components/BannerSOS'
// import { storeHelpMe, storeUserNeedHelp } from '../../store/account'
// import { Coupon } from './components/Coupon'
// import {
//   StopListType,
//   useCollectCouponMutation,
//   useStopListQuery,
// } from '../../services/modules/enjoy'
// import { ModalShowServiceAhead } from './components/ModalShowServiceAhead'
// import { CameraMoment } from '../../theme/svgs/CameraMoment'
// import { ReportBottomSheet } from './components/ReportBottomSheet'
// import { ReportLocation } from '../../theme/svgs/ReportLocation'
// import BottomSheet from '@gorhom/bottom-sheet'
// import { BannerReport } from './components/BannerReport'
// import { service } from '../../ultis/Array'
// import { ModalFinishRide, handleTotalTime } from './components/ModalFinishRide'
// import {
//   distanceShowJstop,
//   distanceShowReport,
//   distanceShowStopAhead,
// } from '../../ultis/constantUtil'

// export type RouteDetailType = {
//   id: number
//   distance: string | number
//   duration: string | number
// }

 export enum ServceType {
   Stop = 'j_stop',
 }

 export enum SOS {
   Cancel,
   Confirm,
 }

// Mapbox.setAccessToken(process.env.PUBLIC_TOKEN_MAPBOX as string)
// Mapbox.setTelemetryEnabled(false)

// const RideScreen = ({ navigation, route }: RootStackScreenProps<'Ride'>) => {
//   const { t } = useTranslation()
//   const { data: dataService } = useServiceQuery()
//   const [loading, setLoading] = useState(true)
//   const [location, setLocation] = useState({ latitude: 0, longitude: 0 })
//   const [pointWayList, setPointWayList] = useState<[number, number][]>([])
//   const [selectLocation, setSelectLocation] = useState<
//     [number, number] | null
//   >()
//   const [routeDirection, setRouteDirection] = useState<RouteFeatureType[]>([])
//   const [mainRouteId, setMainRouteId] = useState<number>()
//   const [routeDetail, setRouteDetail] = useState<RouteDetailType[]>([])
//   const [focusUser, setFocusUser] = useState<boolean>(false)
//   const [searchValue, setSearchValue] = useState<string>()
//   const [resultSearchList, setResultSearchList] = useState<
//     SearchLocationType[]
//   >([])
//   const [showSearch, setShowSearch] = useState<boolean>(false)
//   const [firstLoading, setFirstLoading] = useState<boolean>(true)
//   const [distance, setDistance] = useState(0)
//   const isRunningRef = useRef<boolean>(false)
//   const prevCoords = useRef(null)
//   const [showModalRun, setShowModalRun] = useState<boolean>(false)
//   const routePassed = useRef<[number, number][]>([])
//   const [routeStep, setRouteStep] = useState<RouteStepType[]>([])
//   let routeStepRef = useRef<RouteStepDetail[]>([])
//   const reportBottomSheetRef = useRef<BottomSheet>(null)
//   const coordKey = useRef<string>('')
//   const [saveDistance, saveDistanceResult] = useSaveDistanceMutation()
//   const account = useSelector(accountSelector)
//   const showReportRef = useRef<{
//     data: ListReportType | null
//     showBannerReport: boolean
//     id: string[]
//   }>({ data: null, showBannerReport: false, id: [] })

//   const [mutateFunction] = useMutation(mutationUpdate)
//   const {
//     error,
//     data,
//     refetch,
//     loading: isLoadingUser,
//   } = useQuery<ResponseUserOnMaps>(queryUsersOnMap)
//   const { Images } = useTheme()
//   const { data: stopList, isFetching } = useStopListQuery({
//     login: account?.loggedIn,
//     page: 1,
//   })
//   const { data: reportList, isFetching: isFetchingReportList } =
//     useListReportQuery()
//   const [stop, setStop] = useState<StopListType>({ showCoupon: false })
//   const [collectCoupon, collectCouponResult] = useCollectCouponMutation()
//   const [errorCollect, setErrorCollect] = useState<string>('')
//   const [setSOS, setSOSResult] = useSetSOSMutation()
//   const dispatch = useDispatch()
//   const [selectService, setSelectService] = useState<ServceType | ''>('')
//   const showModalServiceAhead = useRef<{ id: string[]; show: boolean }>({
//     id: [],
//     show: false,
//   })
//   const filterService = useRef<Array<Feature>>([])
//   const [detailService, setDetailService] = useState<string>('')
//   const [openModalEndRide, setModalEndRide] = useState<boolean>(false)

//   const soundSos = useRef<any>(
//     new Sound('sos.mp3', Sound.MAIN_BUNDLE, (error) => {
//       if (error) {
//         console.log('failed to load the sound', error)
//         return
//       }
//     })
//   )

//   const handlePressSos = () => {
//     dispatch(storeHelpMe({ helpMe: true }))
//     soundSos?.current?.setNumberOfLoops(-1)
//     soundSos?.current?.play()
//     isRunningRef?.current && handleStartStop()
//     setSOS({ is_sos: SOS.Confirm })
//   }

//   useEffect(() => {
//     if (setSOSResult.isError) {
//       showToastError({
//         title: t('toast.failed'),
//         message: t('error.errorFetchListLocation'),
//       })
//     }
//   }, [setSOSResult])

//   useEffect(() => {
//     if (!isFetching) {
//       const watchPosition = Geolocation.watchPosition(
//         async (position: any) => {
//           !location?.longitude &&
//             !location?.latitude &&
//             pointWayList?.length === 0 &&
//             setFirstLoading(false)
//           const { latitude, longitude } = position.coords
//           mutateFunction({
//             variables: {
//               id: account?.id,
//               current_position: [longitude, latitude],
//             },
//           })
//           if (
//             prevCoords?.current?.latitude !== latitude &&
//             prevCoords?.current?.longitude !== longitude &&
//             isRunningRef?.current
//           ) {
//             if (prevCoords.current) {
//               const newDistance = calculateDistanceRealtime(
//                 prevCoords?.current?.latitude,
//                 prevCoords?.current?.longitude,
//                 latitude,
//                 longitude
//               )
//               stopList?.content?.forEach((item) => {
//                 const location = JSON.parse(item?.location as string)
//                 const distanceToStop = calculateDistanceRealtimeInMeter(
//                   latitude,
//                   longitude,
//                   location?.[1],
//                   location?.[0]
//                 )
//                 if (
//                   distanceToStop <= distanceShowStopAhead &&
//                   !showModalServiceAhead.current.show &&
//                   !showModalServiceAhead.current.id?.includes(String(item?.id))
//                 ) {
//                   showModalServiceAhead.current.show = true
//                   showModalServiceAhead.current.id = [
//                     ...showModalServiceAhead.current.id,
//                     String(item?.id),
//                   ]
//                 }
//                 if (
//                   distanceToStop <= distanceShowJstop &&
//                   stop?.id !== item?.id
//                 ) {
//                   setStop({ ...item, showCoupon: true })
//                 }
//               })

//               reportList?.content?.forEach((item) => {
//                 const distanceToReport = calculateDistanceRealtimeInMeter(
//                   latitude,
//                   longitude,
//                   item?.coordinates?.[1],
//                   item?.coordinates?.[0]
//                 )
//                 if (
//                   distanceToReport <= distanceShowReport &&
//                   !showReportRef.current.id.includes(item?.id)
//                 ) {
//                   showReportRef.current = {
//                     data: item,
//                     showBannerReport: true,
//                     id: [...showReportRef.current.id, item?.id],
//                   }
//                 } else {
//                   if (
//                     showReportRef.current.showBannerReport &&
//                     item?.id === showReportRef.current.data?.id
//                   ) {
//                     showReportRef.current = {
//                       data: null,
//                       showBannerReport: false,
//                       id: showReportRef.current.id,
//                     }
//                   }
//                 }
//               })
//               setDistance((prev) => prev + newDistance)
//             }
//           }
//           prevCoords.current = position?.coords
//           setLocation({
//             longitude: Number(position?.coords?.longitude),
//             latitude: Number(position?.coords?.latitude),
//           })
//           await setPointWayList((prev) => [
//             [
//               Number(position?.coords?.longitude),
//               Number(position?.coords?.latitude),
//             ],
//             ...prev?.slice(1, prev?.length),
//           ])
//           setLoading(false)
//         },
//         () => {
//           setLoading(false)
//           showToastError({
//             title: t('toast.failed'),
//             message: t('error.errorGetLocation'),
//           })
//         },
//         {
//           enableHighAccuracy: true,
//           distanceFilter: 3,
//         }
//       )

//       return () => {
//         Geolocation.clearWatch(watchPosition)
//       }
//     }
//   }, [stopList])

//   useEffect(() => {
//     const fetchInterval = setInterval(() => {
//       refetch()
//     }, 10000)

//     return () => {
//       clearInterval(fetchInterval)
//     }
//   }, [])

//   useEffect(() => {
//     if (
//       location?.longitude &&
//       location?.latitude &&
//       routeDirection?.length > 0
//     ) {
//       if (
//         routeDirection?.[0]?.features?.[0]?.geometry?.coordinates?.length === 2
//       ) {
//         const totalCoords = [
//           ...routePassed.current,
//           ...routeDirection?.[0]?.features?.[0]?.geometry?.coordinates,
//         ]
//         const newDistance = totalCoords.reduce((total, cur, index, arr) => {
//           if (arr?.length - 1 === index) {
//             return total
//           } else {
//             return (total += calculateDistanceRealtime(
//               cur?.[1],
//               cur?.[0],
//               arr[index + 1]?.[1],
//               arr[index + 1]?.[0]
//             ))
//           }
//         }, 0)
//         setDistance((prev) => (prev > newDistance ? prev : newDistance))
//         handleEndRide()
//         saveDistance({
//           status: 'end',
//           time: formatDayTime(new Date()),
//           coordinates: totalCoords,
//           coordinates_key: coordKey.current,
//           distance: distance,
//           point: Math.floor(distance),
//           is_complete: 1,
//         })
//       } else {
//         const reloadMainRoute = routeDirection?.map((item) => {
//           if (item?.id === mainRouteId) {
//             routePassed.current = [
//               ...routePassed.current,
//               item?.features?.[0]?.geometry?.coordinates?.[0],
//             ]
//             if (routePassed.current?.length > 1) {
//               const totalDistance = routePassed.current.reduce(
//                 (total, cur, index, arr) => {
//                   if (arr?.length - 1 === index) {
//                     return total
//                   } else {
//                     return (total += calculateDistanceRealtime(
//                       cur?.[1],
//                       cur?.[0],
//                       arr[index + 1]?.[1],
//                       arr[index + 1]?.[0]
//                     ))
//                   }
//                 },
//                 0
//               )
//               setDistance(totalDistance)
//             }
//             if (
//               JSON.stringify(
//                 item?.features?.[0]?.geometry?.coordinates?.[0]
//               ) ===
//               JSON.stringify(
//                 routeStep?.[0]?.geometry?.coordinates?.[
//                   routeStep?.[0]?.geometry?.coordinates?.length - 1
//                 ]
//               )
//             ) {
//               setRouteStep((prev) => [...prev.slice(1, prev.length)])
//             }
//             return {
//               ...item,
//               features: [
//                 {
//                   ...item?.features?.[0],
//                   geometry: {
//                     ...item?.features?.[0]?.geometry,
//                     coordinates: [
//                       ...item?.features?.[0]?.geometry?.coordinates?.slice(
//                         1,
//                         item?.features?.[0]?.geometry?.coordinates?.length
//                       ),
//                     ],
//                   },
//                 },
//               ],
//             }
//           } else {
//             return item
//           }
//         })
//         setRouteDirection(reloadMainRoute)
//       }
//     }
//   }, [location])

//   useEffect(() => {
//     if (saveDistanceResult.isSuccess) {
//       if (saveDistanceResult?.data?.content?.status === 'start') {
//         coordKey.current = saveDistanceResult?.data?.content?.coordinates_key
//       } else if (saveDistanceResult?.data?.content?.status === 'end') {
//         routePassed.current = []
//         coordKey.current = ''
//         setModalEndRide(true)
//       }
//     }
//     if (saveDistanceResult.isError) {
//       showToastError({
//         title: t('toast.failed'),
//         message: t('error.errorSaveDistance'),
//       })
//     }
//   }, [saveDistanceResult])

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       searchValue && handleSearchLocation(searchValue as string)
//     }, 300)

//     return () => clearTimeout(timer)
//   }, [searchValue])

//   useEffect(() => {
//     if (route?.params?.itemFeaturedShop) {
//       setRouteDirection([])
//       setRouteDetail([])
//       setPointWayList(pointWayList.slice(0, 1))
//       setMainRouteId(0)
//     }
//   }, [route?.params?.itemFeaturedShop])

//   useEffect(() => {
//     if (collectCouponResult.isSuccess) {
//       setStop((prev) => ({ ...prev, showCoupon: false }))
//       navigation.navigate('MyRewards', {
//         coupons: stop?.coupons,
//         nameStop: stop?.parking_name,
//       })
//     }
//     if (collectCouponResult.isError) {
//       setErrorCollect(`${t('error.errorCollect')}`)
//     }
//   }, [collectCouponResult])

//   const handleEndRide = useCallback(() => {
//     isRunningRef.current = false
//     showModalServiceAhead.current = { id: [], show: false }
//     showReportRef.current = { data: null, id: [], showBannerReport: false }
//     setDetailService('')
//     setShowModalRun(false)
//     setRouteDetail([])
//     setRouteDirection([])
//     setSelectLocation(null)
//     setMainRouteId(0)
//     setPointWayList((prev) => prev?.slice(0, 1))
//   }, [])

//   const handleStartStop = useCallback(() => {
//     isRunningRef.current = !isRunningRef.current
//   }, [])

//   const makeRouterFeature = useCallback(
//     (coordinates: [number, number][], id: number) => ({
//       id: id,
//       type: 'FeatureCollection',
//       features: [
//         {
//           type: 'Feature',
//           properties: {},
//           geometry: {
//             type: 'LineString',
//             coordinates: coordinates,
//           },
//         },
//       ],
//     }),
//     []
//   )

//   const createRouterLine = async (coords: [number, number][]) => {
//     setRouteDetail([])
//     setLoading(true)
//     let allCoords = coords?.reduce(
//       (totalString, current, index, array) =>
//         (totalString =
//           totalString +
//           `${current?.[0]},${current?.[1]}${
//             array.length - 1 === index ? '' : ';'
//           }`),
//       ''
//     )
//     const geometries = 'geojson'
//     const url = `${ApiRoutes.ROUTE_MAPBOX}/${allCoords}?alternatives=true&geometries=${geometries}&steps=true&banner_instructions=true&overview=full&voice_instructions=true&access_token=${process.env.PUBLIC_TOKEN_MAPBOX}`
//     try {
//       let response = await fetch(url)
//       let json = await response.json()
//       json.routes.forEach((data: any, index: number) => {
//         setRouteDetail((prev) => [
//           ...prev,
//           {
//             id: index,
//             distance: (data.distance / 1000).toFixed(2),
//             duration: (data.duration / 60).toFixed(2),
//           },
//         ])
//         routeStepRef.current = [
//           ...((routeStepRef.current as RouteStepDetail[]) ?? []),
//           { id: 0, routeStep: data?.legs?.[0]?.steps },
//         ]
//       })

//       for (let a = 0; a < json?.routes?.length; a++) {
//         let coordinates: [number, number][] = []
//         for (
//           let i = 0;
//           i <= json?.routes?.[a]?.geometry?.coordinates?.length - 1;
//           i++
//         ) {
//           if (i === json?.routes?.[a]?.geometry?.coordinates?.length - 1) {
//             coordinates.push(json?.routes?.[a]?.geometry?.coordinates?.[i])
//           } else if (
//             i ===
//             json?.routes?.[a]?.geometry?.coordinates?.length - 2
//           ) {
//             coordinates.push(
//               ...calculateIntermediatePoints(
//                 json?.routes?.[a]?.geometry?.coordinates?.[i],
//                 json?.routes?.[a]?.geometry?.coordinates?.[i + 1]
//               )
//             )
//           } else {
//             coordinates.push(
//               ...calculateIntermediatePoints(
//                 json?.routes?.[a]?.geometry?.coordinates?.[i],
//                 json?.routes?.[a]?.geometry?.coordinates?.[i + 1],
//                 json?.routes?.[a]?.geometry?.coordinates?.[i + 2]
//               )
//             )
//           }
//         }
//         if (coordinates?.length > 0) {
//           let randomId = Math.random()
//           const routerFeature = makeRouterFeature(
//             [
//               [Number(location?.longitude), Number(location?.latitude)],
//               ...coordinates,
//             ],
//             randomId
//           )
//           setRouteDirection((prev) => [...prev, routerFeature])
//           setRouteDetail((prev) => [
//             ...prev.map((item, index) =>
//               index === a ? { ...item, id: randomId } : item
//             ),
//           ])
//           const softIdRouteStep = routeStepRef.current?.map((item, index) =>
//             index === a ? { ...item, id: randomId } : item
//           )
//           routeStepRef.current = softIdRouteStep
//         }
//       }
//     } catch {
//       showToastError({
//         title: t('toast.failed'),
//         message: t('error.errorRouteLine'),
//       })
//       setPointWayList((prev) => prev?.slice(0, 1))
//     } finally {
//       setLoading(false)
//     }
//   }

//   const handleGetDirection = useCallback(
//     async (locationSelected: Feature<Geometry, GeoJsonProperties>) => {
//       if (pointWayList?.length < 10) {
//         setRouteDirection([])
//         setSelectLocation(locationSelected?.geometry?.coordinates)
//         setPointWayList((prev) => [
//           ...prev,
//           locationSelected?.geometry?.coordinates,
//         ])
//         setMainRouteId(0)
//         await createRouterLine([
//           ...pointWayList,
//           locationSelected?.geometry?.coordinates,
//         ])
//       }
//     },
//     [pointWayList]
//   )

//   const handleDeletePoint = useCallback(
//     async (locationRoute: [number, number]) => {
//       const softArr = pointWayList?.filter(
//         (item) => JSON.stringify(item) !== JSON.stringify(locationRoute)
//       )
//       if (softArr?.length === 1) {
//         setRouteDirection([])
//         setRouteDetail([])
//         setSelectLocation(null)
//         setMainRouteId(0)
//       } else {
//         setRouteDirection([])
//         setRouteDetail([])
//         await createRouterLine(softArr)
//       }
//       setPointWayList(softArr)
//     },
//     [pointWayList]
//   )

//   const handleSearchLocation = useCallback(
//     async (textSearch: string) => {
//       setSelectLocation(undefined)
//       if (textSearch) {
//         const url =
//           `${ApiRoutes.SEARCH_MAPBOX}?q=${textSearch}&` +
//           new URLSearchParams({
//             access_token: process.env.PUBLIC_TOKEN_MAPBOX as string,
//             session_token: '',
//             language: 'en', //response return english
//             country: 'sg', //Singapore
//             proximity: `${location?.longitude},${location?.latitude}`,
//             limit: '10',
//           })
//         const response = await fetch(url)
//         await response
//           .json()
//           .then(
//             (result) =>
//               result?.suggestions.length > 0 &&
//               setResultSearchList(result?.suggestions)
//           )
//           .catch(() =>
//             showToastError({
//               title: t('toast.failed'),
//               message: t('error.errorFetchListLocation'),
//             })
//           )
//       } else {
//         setResultSearchList([])
//       }
//     },
//     [searchValue]
//   )

//   const handleRetrieveLocationSelected = async (mapbox_id: string) => {
//     setLoading(true)
//     const url =
//       `${ApiRoutes.RETRIEVE_LOCATION_MAPBOX}/${mapbox_id}?` +
//       new URLSearchParams({
//         session_token: '',
//         access_token: process.env.PUBLIC_TOKEN_MAPBOX as string,
//       })
//     const response = await fetch(url)
//     await response
//       .json()
//       .then(async (result) => {
//         if (result?.features?.length > 0) {
//           setSelectLocation(
//             result?.features?.[0]?.geometry?.coordinates as [number, number]
//           )
//           setPointWayList((prev) => [
//             ...prev,
//             result?.features?.[0]?.geometry?.coordinates as [number, number],
//           ])
//           await createRouterLine([
//             ...pointWayList,
//             result?.features?.[0]?.geometry?.coordinates as [number, number],
//           ])
//           setResultSearchList([])
//           setSearchValue('')
//           setLoading(false)
//           setShowSearch(false)
//         } else {
//           showToastInfo({
//             title: t('toast.info'),
//             message: t('info.infoNotFoundCoordinateOfLocation'),
//           })
//         }
//       })
//       .catch(() => {
//         showToastError({
//           title: t('toast.failed'),
//           message: t('error.errorFetchLocationDetail'),
//         })
//       })
//   }

//   useEffect(() => {
//     const handleAppStateChange = (nextAppState: string) => {
//       if (nextAppState === 'active' && account?.helpMe) {
//         soundSos?.current?.play()
//       }
//     }
//     const subscription = AppState.addEventListener(
//       'change',
//       handleAppStateChange
//     )
//     return () => {
//       subscription.remove()
//     }
//   }, [loading])

//   useEffect(() => {
//     if (account?.helpMe) {
//       soundSos?.current?.play()
//     }
//   }, [loading])

//   useEffect(() => {
//     refetch()
//   }, [account?.userNeedHelp])

//   return (
//     <Box flex={1}>
//       {(loading ||
//         isFetching ||
//         (Boolean(coordKey.current) && saveDistanceResult?.isLoading)) && (
//         <Center
//           position="absolute"
//           width={width_screen}
//           height={height_screen}
//           bgColor={'rgba(0,0,0,.3)'}
//           zIndex={200}
//           bottom="0"
//         >
//           <ActivityIndicator size={'large'} color={Colors.white} />
//         </Center>
//       )}
//       {showSearch && (
//         <ScrollView
//           style={{ backgroundColor: Colors.white }}
//           contentContainerStyle={{ flexGrow: 1, paddingBottom: 100 }}
//           pt="24"
//           onScroll={() => Keyboard.dismiss()}
//         >
//           {resultSearchList?.map((item, index) => (
//             <TouchableOpacity
//               key={index}
//               onPress={() => handleRetrieveLocationSelected(item?.mapbox_id)}
//             >
//               <ItemSearchLocation
//                 name={item?.name}
//                 full_address={item?.full_address as string}
//                 feature_type={'search'}
//                 distance={item?.distance}
//                 place_formatted={item?.place_formatted}
//                 search
//               />
//             </TouchableOpacity>
//           ))}
//         </ScrollView>
//       )}
//       {data?.usersOnMapQuery?.find(
//         (item) => item?.is_sos && item?.id !== account?.id
//       ) &&
//         showModalRun && <BannerSOS t={t} />}
//       {/* report?.showBannerReport && showModalRun  */}
//       {showReportRef.current.showBannerReport && showModalRun && (
//         <BannerReport
//           t={t}
//           reportData={showReportRef.current.data as ListReportType}
//           onClose={() =>
//             setTimeout(() => {
//               showReportRef.current.showBannerReport = false
//             }, 10000)
//           }
//         />
//       )}
//       {!firstLoading && (
//         <Mapbox.MapView
//           style={{ flex: 1, display: showSearch ? 'none' : 'flex' }}
//           zoomEnabled
//           styleURL="mapbox://styles/mapbox/streets-v12"
//           rotateEnabled
//           onPress={(feature) =>
//             !showModalRun && !selectService && handleGetDirection(feature)
//           }
//           onTouchMove={() => setFocusUser(false)}
//         >
//           <Mapbox.Camera
//             zoomLevel={16}
//             centerCoordinate={
//               (route?.params?.itemFeaturedShop?.location as any) ||
//               selectLocation || [
//                 Number(location?.longitude),
//                 Number(location?.latitude),
//               ]
//             }
//             pitch={0}
//             animationMode="none"
//             animationDuration={0}
//             followUserLocation={focusUser}
//           />

//           {selectService && (
//             <Mapbox.ShapeSource
//               id="symbolLocationSource"
//               hitbox={{ width: 30, height: 30 }}
//               shape={{
//                 type: 'FeatureCollection',
//                 features: filterService.current,
//               }}
//               onPress={(e) => {
//                 const serviceId = String(e?.features?.[0]?.id)?.split(
//                   selectService
//                 )?.[1]
//                 if (serviceId !== detailService) {
//                   setDetailService(serviceId)
//                 }
//               }}
//             >
//               <Mapbox.Images
//                 images={{
//                   ['j_stop']: require('../../theme/assets/images/bike_shop.png'),
//                 }}
//               />

//               <Mapbox.SymbolLayer
//                 filter={['==', 'icon', selectService]}
//                 id={'1'}
//                 style={{
//                   iconAllowOverlap: true,
//                   iconIgnorePlacement: true,
//                   iconSize: 0.05,
//                   iconImage: {
//                     [ServceType.Stop]: 'j_stop',
//                   }[selectService],
//                 }}
//               />
//             </Mapbox.ShapeSource>
//           )}

//           {routeDirection?.length > 0 &&
//             routeDirection?.map((item, index) => (
//               <Mapbox.ShapeSource
//                 key={String(index)}
//                 id={`line${item?.id}`}
//                 shape={item as any}
//                 onPress={() => setMainRouteId(item?.id)}
//               >
//                 <Mapbox.LineLayer
//                   id={`routerLine${item?.id}`}
//                   style={{
//                     lineColor: (
//                       mainRouteId ? item?.id === mainRouteId : index === 0
//                     )
//                       ? 'blue'
//                       : 'rgba(0,0,255, .3)',
//                     lineWidth: 4,
//                   }}
//                 />
//               </Mapbox.ShapeSource>
//             ))}
//           {!loading &&
//             (pointWayList.length > 2
//               ? pointWayList.slice(1).map((item, index) => (
//                   <Mapbox.PointAnnotation
//                     key={String(index)}
//                     id={`destinationPoint${index}`}
//                     coordinate={item as [number, number]}
//                     onSelected={() => !showModalRun && handleDeletePoint(item)}
//                   >
//                     {
//                       {
//                         0: <PointA />,
//                         1: <PointB />,
//                         2: <PointC />,
//                         3: <PointD />,
//                         4: <PointE />,
//                         5: <PointF />,
//                         6: <PointG />,
//                         7: <PointH />,
//                         8: <PointI />,
//                       }[index] as ReactElement
//                     }
//                   </Mapbox.PointAnnotation>
//                 ))
//               : pointWayList.length === 2 && (
//                   <Mapbox.PointAnnotation
//                     key={String(0)}
//                     id={`destinationPoint0`}
//                     coordinate={pointWayList[1] as [number, number]}
//                     onSelected={() =>
//                       !showModalRun && handleDeletePoint(pointWayList[1])
//                     }
//                   >
//                     <LocationIcon
//                       fill={Colors.red1000}
//                       width={24}
//                       height={24}
//                     />
//                   </Mapbox.PointAnnotation>
//                 ))}
//           <Mapbox.UserLocation
//             androidRenderMode="gps"
//             animated
//             requestsAlwaysUse
//           />
//           {data?.usersOnMapQuery?.map((e, index) => (
//             <>
//               <Mapbox.MarkerView
//                 key={String(index)}
//                 id={`marker${index}`}
//                 coordinate={e.current_position}
//               >
//                 <View
//                   style={{
//                     alignItems: 'center',
//                   }}
//                 >
//                   {e?.is_sos && (
//                     <Injured height={28 * scaleH} width={32 * scaleW} />
//                   )}
//                   <Image
//                     alt="image user"
//                     source={Images.ride.level1}
//                     style={{ height: 50 * scaleH, width: 50 * scaleW }}
//                   />
//                 </View>
//               </Mapbox.MarkerView>
//               <Mapbox.MarkerView
//                 key={String(index + 100)}
//                 id={`marker${index + 100}`}
//                 coordinate={e.current_position}
//               >
//                 <View
//                   style={{
//                     alignItems: 'center',
//                   }}
//                 >
//                   {e?.is_sos && (
//                     <Injured height={28 * scaleH} width={32 * scaleW} />
//                   )}
//                   <Image
//                     source={Images.ride.level1}
//                     style={{ height: 50 * scaleH, width: 50 * scaleW }}
//                   />
//                 </View>
//               </Mapbox.MarkerView>
//             </>
//           ))}
//           {stopList?.content?.map((item, index) => (
//             <Mapbox.MarkerView
//               id="shopPoint"
//               coordinate={JSON.parse(item?.location as string)}
//               key={index}
//               children={
//                 <Center>
//                   <Image
//                     alt="stop image"
//                     source={{
//                       uri: item?.images?.[0],
//                     }}
//                     style={{
//                       width: 26,
//                       height: 26,
//                       position: 'absolute',
//                       top: 5,
//                       zIndex: 100,
//                     }}
//                     borderRadius={13}
//                   />
//                   <LocationIcon
//                     fill={Colors.green1000}
//                     width={46}
//                     height={46}
//                   />
//                   <Center
//                     py="0.5"
//                     px="4"
//                     bgColor={Colors.bgSpinnerLight}
//                     borderRadius={10}
//                   >
//                     <Text
//                       size={14}
//                       font="montserrat-medium"
//                       color={Colors.text}
//                     >
//                       {item?.parking_name}
//                     </Text>
//                   </Center>
//                 </Center>
//               }
//             />
//           ))}

//           {reportList?.content?.map((item, index) => (
//             <Mapbox.MarkerView
//               id="shopPoint"
//               coordinate={item?.coordinates}
//               key={index}
//               children={<ReportLocation />}
//             />
//           ))}
//         </Mapbox.MapView>
//       )}

//       {!showModalRun ? (
//         <HStack
//           position="absolute"
//           top="10"
//           left="2.5"
//           space="2.5"
//           bgColor={showSearch ? 'white' : 'transparent'}
//           borderRadius={20 * scaleW}
//           alignItems="center"
//         >
//           <Pressable
//             onPress={() => {
//               Keyboard.dismiss()
//               setResultSearchList([])
//               setSearchValue('')
//               if (showSearch) {
//                 setShowSearch(false)
//               } else if (selectService || detailService) {
//                 setRouteDirection([])
//                 setRouteDetail([])
//                 setPointWayList(pointWayList?.slice(0, 1))
//                 setMainRouteId(0)
//                 setDetailService('')
//                 setSelectService('')
//                 filterService.current = []
//               } else {
//                 route?.params?.beforeScreen()
//                 if (route?.params?.itemFeaturedShop) {
//                   setRouteDirection([])
//                   setRouteDetail([])
//                   setPointWayList(pointWayList?.slice(0, 1))
//                   setMainRouteId(0)
//                 }
//               }
//             }}
//           >
//             {showSearch ? <GoBack width={20} height={20} /> : <GoBackFilled />}
//           </Pressable>
//           {!route?.params?.itemFeaturedShop && (
//             <InputSearchRide
//               searchValue={searchValue as string}
//               setResultSearchList={setResultSearchList}
//               setSearchValue={setSearchValue}
//               setShowSearch={setShowSearch}
//               showSearch={showSearch}
//               t={t}
//             />
//           )}
//         </HStack>
//       ) : (
//         <Button
//           disabled={saveDistanceResult.isLoading}
//           colorTitle={Colors.white}
//           title={t('button.end') as string}
//           width={86}
//           height={40}
//           customContainer={{
//             backgroundColor: Colors.pink1000,
//             borderRadius: 40,
//             position: 'absolute',
//             right: 10,
//             bottom: 220 * scaleH,
//           }}
//           onPress={() => {
//             saveDistance({
//               time: formatDayTime(new Date()),
//               status: 'end',
//               coordinates:
//                 routePassed.current?.length > 0
//                   ? routePassed.current
//                   : [
//                       routeDirection?.[0]?.features?.[0]?.geometry
//                         ?.coordinates?.[0],
//                     ],
//               coordinates_key: coordKey.current,
//               distance: Number(distance.toFixed(2)),
//               point: Math.floor(distance),
//               is_complete: 1,
//             })
//             handleEndRide()
//             setDistance(0)
//           }}
//         />
//       )}
//       {!showSearch && (
//         <>
//           {!showModalRun && (
//             <View
//               style={{
//                 position: 'absolute',
//                 top: 100,
//                 left: 10,
//               }}
//             >
//               {/* <HStack marginBottom={2}>
//                 {service.map((e) => (
//                   <TouchableOpacity
//                     disabled={e.type === selectService}
//                     style={{
//                       padding: 10,
//                       backgroundColor: '#fff',
//                       marginRight: 10,
//                       borderRadius: 30,
//                       borderWidth: e.type === selectService ? 1 : 0,
//                       borderColor: '#000',
//                     }}
//                     onPress={() => {
//                       filterService.current = dataService?.content?.j_stop?.map(
//                         (item) => ({
//                           ...item.detail,
//                         })
//                       ) as Feature[]
//                       setSelectService(e.type)
//                     }}
//                   >
//                     <Text
//                       color={
//                         e.type === selectService ? '#000' : Colors.grey1000
//                       }
//                     >
//                       {e.title}
//                     </Text>
//                   </TouchableOpacity>
//                 ))}
//               </HStack> */}
//               <HStack
//                 alignItems="center"
//                 justifyContent={'center'}
//                 space="1"
//                 bgColor="rgba(255,255,255,.69)"
//                 p="2"
//                 borderRadius={20}
//                 width={100}
//               >
//                 <Text font="montserrat-medium" color={Colors.text}>
//                   25°C
//                 </Text>
//                 <CloudyIcon />
//               </HStack>
//             </View>
//           )}
//           <VStack
//             space="6"
//             bottom={showModalRun ? 275 * scaleH : '32'}
//             position="absolute"
//             right="2.5"
//           >
//             <Box alignSelf="flex-end">
//               <TouchableOpacity onPress={handlePressSos}>
//                 <SosIcon width={56} height={56} />
//               </TouchableOpacity>
//             </Box>

//             <Box alignSelf="flex-end">
//               <TouchableOpacity
//                 onPress={() =>
//                   navigation.navigate('ShareJoy', { location: location })
//                 }
//               >
//                 <CameraMoment />
//               </TouchableOpacity>
//             </Box>
//             <HStack
//               alignItems="center"
//               justifyContent="space-between"
//               width={width_screen - 20}
//             >
//               <TouchableOpacity onPress={() => setFocusUser(true)}>
//                 <DirectionIcon />
//               </TouchableOpacity>
//               <TouchableOpacity
//                 onPress={() => reportBottomSheetRef.current.present()}
//               >
//                 <CameraRideIcon />
//               </TouchableOpacity>
//             </HStack>
//           </VStack>
//           {(selectLocation ||
//             route?.params?.itemFeaturedShop?.location ||
//             detailService) &&
//           routeDirection?.length > 0 ? (
//             <Center position="absolute" bottom="0" zIndex="1">
//               <HStack
//                 bgColor="white"
//                 shadow="5"
//                 w={width_screen}
//                 py="5"
//                 px="2.5"
//                 borderTopLeftRadius={12}
//                 borderTopRightRadius={12}
//                 justifyContent="space-between"
//                 alignItems="center"
//               >
//                 <VStack space="1">
//                   {Number(routeDetail?.length) > 0 &&
//                     routeDetail?.map((item, index) => (
//                       <ItemOptionRoute
//                         key={index}
//                         index={index}
//                         item={item}
//                         t={t}
//                         mainRouteId={mainRouteId as number}
//                       />
//                     ))}
//                 </VStack>
//                 <Button
//                   colorTitle={Colors.white}
//                   title={t('button.go') as string}
//                   width={80}
//                   height={80}
//                   customContainer={{
//                     backgroundColor: Colors.green1000,
//                     borderRadius: 40,
//                   }}
//                   onPress={() => {
//                     setFocusUser(true)
//                     setShowModalRun(true)
//                     !mainRouteId && setMainRouteId(routeDirection?.[0]?.id)
//                     setRouteDirection(
//                       mainRouteId
//                         ? routeDirection?.filter(
//                             (item) => item?.id === mainRouteId
//                           )
//                         : routeDirection?.slice(0, 1)
//                     )
//                     setRouteStep(
//                       mainRouteId
//                         ? (routeStepRef.current.find(
//                             (item) => item?.id === mainRouteId
//                           )?.routeStep as any)
//                         : routeStepRef.current?.[0]?.routeStep
//                     )
//                     saveDistance({
//                       time: formatDayTime(new Date()),
//                       status: 'start',
//                       coordinates: [
//                         routeDirection?.[0]?.features?.[0]?.geometry
//                           ?.coordinates?.[0],
//                       ],
//                     })
//                   }}
//                 />
//               </HStack>
//             </Center>
//           ) : (
//             route?.params?.itemFeaturedShop && (
//               <DetailShopBottomSheet
//                 t={t}
//                 data={route?.params?.itemFeaturedShop as any}
//                 onPress={async () => {
//                   await createRouterLine([
//                     ...pointWayList,
//                     route?.params?.itemFeaturedShop?.location as any,
//                   ])
//                 }}
//               />
//             )
//           )}
//         </>
//       )}
//       {!loading && (showModalRun || account?.helpMe) && (
//         <ModalRun
//           t={t}
//           onPressGo={handleStartStop}
//           routeDetail={
//             routeDetail?.find(
//               (item) => item?.id === mainRouteId
//             ) as RouteDetailType
//           }
//           distance={distance}
//           routeStep={routeStep?.[0]}
//           showModalSos={account?.helpMe as boolean}
//           showModalRun={showModalRun}
//           onCloseSos={() => {
//             dispatch(storeHelpMe({ helpMe: false }))
//             soundSos?.current?.stop()
//             dispatch(storeUserNeedHelp({ userNeedHelp: false }))
//             setSOS({ is_sos: SOS.Cancel })
//           }}
//           soundSos={soundSos}
//         />
//       )}
//       {stop?.showCoupon && (
//         <Coupon
//           open={stop?.showCoupon}
//           onClose={() => setStop((prev) => ({ ...prev, showCoupon: false }))}
//           imgStop={stop?.images?.[0]}
//           imgCoupon={stop?.coupons?.[0]?.image}
//           handleCollect={() => {
//             collectCoupon(stop?.coupons?.[0]?.id)
//             setErrorCollect('')
//           }}
//           loadingCollect={collectCouponResult?.isLoading}
//           errorCollect={errorCollect}
//           collected={stop?.coupons?.[0]?.collected as 0 | 1}
//         />
//       )}
//       {showModalServiceAhead.current.show && showModalRun && (
//         <ModalShowServiceAhead
//           t={t}
//           title="ride.joyStop"
//           description="ride.stopToDiscover"
//           distanceAhead={200}
//           handleCloseModal={() =>
//             setTimeout(() => {
//               showModalServiceAhead.current.show = false
//             }, 10000)
//           }
//         />
//       )}
//       {!showModalRun &&
//         !showSearch &&
//         !Boolean(routeDirection?.length) &&
//         Boolean(detailService) && (
//           <DetailShopBottomSheet
//             t={t}
//             data={
//               dataService?.content?.j_stop?.find(
//                 (item) => item?.id === detailService
//               ) as any
//             }
//             onPress={async () => {
//               await createRouterLine([
//                 ...pointWayList,
//                 dataService?.content?.j_stop?.find(
//                   (item) => item?.id === detailService
//                 )?.detail?.geometry?.coordinates as [number, number],
//               ])
//             }}
//           />
//         )}
//       <ReportBottomSheet
//         t={t}
//         reportBottomSheetRef={reportBottomSheetRef}
//         location={location}
//       />
//       {openModalEndRide && (
//         <ModalFinishRide
//           open={openModalEndRide}
//           onClose={() => setModalEndRide(false)}
//           t={t}
//           data={saveDistanceResult?.data?.content as SaveDistanceType}
//           onShare={(uri: string) => {
//             setModalEndRide(false)
//             navigation.navigate('ShareJoy', {
//               location: location,
//               routeMap: {
//                 distance: saveDistanceResult?.data?.content?.distance,
//                 time: handleTotalTime(
//                   saveDistanceResult?.data?.content?.time_start,
//                   saveDistanceResult?.data?.content?.time
//                 ),
//                 uriMap: uri,
//               },
//               images: [{ uri, type: 'imageRoute' }],
//             })
//           }}
//         />
//       )}
//     </Box>
//   )
// }
// export default RideScreen
