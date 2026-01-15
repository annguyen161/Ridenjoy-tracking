import {
  ActivityIndicator,
  TouchableOpacity,
  AppState,
  Platform,
  Image,
  StyleSheet,
  View,
} from 'react-native'
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import MapView, { Marker, LatLng, Polyline } from 'react-native-maps'
import { decode } from '@googlemaps/polyline-codec'
import BackgroundGeolocation from 'react-native-background-geolocation'
import { useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'
import Sound from 'react-native-sound'
import BottomSheet, { BottomSheetModal } from '@gorhom/bottom-sheet'
import { GoBackFilled, UserLocationIcon } from '../../theme/svgs'
import { showSuccessToast, showToastError } from '../../ultis/toastUtil'
import {
  handleCheckOfOldDevice,
  height_screen,
  scaleH,
  scaleW,
  width_screen,
} from '../../ultis/Dimensions'
import {
  POIName,
  RouteLineOneMapType,
  UserOnMaps,
  ZoomLevelType,
} from '../../../@types/type'
import { RootStackScreenProps } from '../../../@types/navigation'
import { Colors } from '../../theme/Variables'
import { useStopListQuery, StopListType } from '../../services/modules/enjoy'
import {
  useListReportQuery,
  useSetSOSMutation,
  useSaveDistanceMutation,
  ListReportType,
  usePoiListQuery,
} from '../../services/modules/ride'
import { accountSelector } from '../../store/selector/AccountSelector'
import { storeHelpMe, storeUserNeedHelp } from '../../store/account'
import { MobilityModeType, SelectRouteBox } from './components/SelectRouteBox'
import { SOS } from '../Ride/RideScreen'
import { ModalRun } from '../Ride/components/ModalRun'
import { DetailShopBottomSheet } from '../Ride/components/DetailShopBottomSheet'
import {
  ModalFinishRide,
  handleTotalTime,
} from '../Ride/components/ModalFinishRide'
import { ReportBottomSheet } from '../Ride/components/ReportBottomSheet'
import {
  calculateAverageSpeed,
  calculateDistanceRealtime,
  calculateIntermediatePoints,
} from '../../ultis/MathUtils'
import {
  DistanceFilterForEachMode,
  DistanceFilterForRide,
  SocketChannel,
  distanceFilter10m,
  distanceFilter50m,
  imageAedLocation,
} from '../../ultis/constantUtil'
import { formatDayTime } from '../../ultis/formatUtils'
import { SelectMobilityMode } from './components/SelectMobilityMode'
import { ApiRoutes } from '../../services/config'
import { PopupLaunch } from './components/PopupLaunch'
import { POI } from '../../ultis/Array'
import { MapUI, ServiceListType } from './components/MapUI'
import { ServiceAroundUser } from './components/ServiceAroundUser'
import { ResourceContainer } from './components/ResourceContainer'
import { ButtonsContainer } from './components/ButtonsContainer'
import { serviceSelector } from '../../store/selector/ServiceSelector'
import { DetailReportBottomSheet } from '../Ride/components/DetailReportBottomSheet'
import {
  removeFormatTimeRide,
  removeRideProcess,
  storeRideProcess,
} from '../../ultis/LocalStorageUtils'
import { HandleConfigBackgroundGeolocation } from '../../ultis/ConfigGeolocationUtils'
import { socket } from '../../services/socket'
import { networkSelector } from '../../store/selector/NetworkSelector'
import { BannerSOS } from '../Ride/components/BannerSOS'
import { Injured } from '../../theme/svgs/Injured'
import FastImage from 'react-native-fast-image'
import { FilterPOI } from './components/FilterPOI'

const OneMapRideScreen = ({
  navigation,
  route,
}: RootStackScreenProps<'OneMapRide'>) => {
  const { t } = useTranslation()
  const account = useSelector(accountSelector)
  const dispatch = useDispatch()
  const { data: stopList } = useStopListQuery({
    page: 1,
  })
  const { data: dataPOI } = usePoiListQuery()
  const { data: reportList } = useListReportQuery()
  const [firstLoading, setFirstLoading] = useState<boolean>(true)
  const [loading, setLoading] = useState<boolean>(false)
  // const [showSearch, setShowSearch] = useState<boolean>(false)
  const [showSelectRoute, setShowSelectRoute] = useState<boolean>(false)
  const [showModalRun, setShowModalRun] = useState<boolean>(false)
  const [openModalEndRide, setModalEndRide] = useState<boolean>(false)
  const [openMobilityMode, setOpenMobilityMode] = useState<boolean>(false)
  const [openPopupLaunch, setOpenPopupLaunch] = useState<boolean>(true)
  const [distance, setDistance] = useState<number>(
    route?.params?.rideProcess?.distance ?? 0
  )
  const [markerPoint, setMarkerPoint] = useState<number[][]>([])
  const [routeLine, setRouteLine] = useState<RouteLineOneMapType[]>([])
  const [userLocation, setUserLocation] = useState<
    { speed: number; heading: number } & LatLng
  >({
    latitude: 0,
    longitude: 0,
    speed: 0,
    heading: 0,
  })
  const [selectRouteLine, setSelectRouteLine] =
    useState<RouteLineOneMapType | null>(null)
  const [selectPOI, setSelectPOI] = useState<POIName | string>('')
  const [showReportSheet, setShowReportSheet] = useState<boolean>(false)
  const [data, setData] = useState<UserOnMaps[]>([])
  const stopIdAroundUser = useRef<string[]>([])
  const isRunningRef = useRef<boolean>(false)
  const [setSOS] = useSetSOSMutation()
  const [saveDistance, saveDistanceResult] = useSaveDistanceMutation()
  const reportBottomSheetRef = useRef<BottomSheet>(null)
  const detailReportBottomSheetRef = useRef<BottomSheetModal | null>(null)
  const showModalServiceAhead = useRef<boolean>(false)
  const showModalServiceArrived = useRef<boolean>(false)

  const showReportRef = useRef<{
    data: ListReportType | null
    showBannerReport: boolean
    id: string[]
  }>({ data: null, showBannerReport: false, id: [] })
  const coordKey = useRef<string>(
    route?.params?.rideProcess?.coordinateKey ?? ''
  )
  const routePassed = useRef<[number, number][]>(
    route?.params?.rideProcess?.routePassed ?? []
  )
  const mapRef = useRef<MapView | null>(null)
  const tokenOneMap = useRef<string>()
  const mobilityMode = useRef<string>(
    route?.params?.rideProcess?.mobilityMode ?? ''
  )
  const firstLocationRef = useRef<LatLng | null>(null)
  const idReportSelected = useRef<string>('')
  const service = useSelector(serviceSelector)
  const avgSpeed = useRef<number>(route?.params?.rideProcess?.avgSpeed ?? 0)
  const zoomLevel = useRef<ZoomLevelType>({
    latitudeDelta: 0.0063,
    longitudeDelta: (0.0063 * width_screen) / height_screen,
  })
  const stopInfoRef = useRef<StopListType | null>(null)
  const prevLocation = useRef<LatLng>({ longitude: 0, latitude: 0 })
  const networkInfo = useSelector(networkSelector)
  const totalReportAround = useRef<number>(0)

  const sortAedLocation = useMemo(() => {
    if (!service?.data) return []
    return service.data.filter((item) => {
      const convertLocation = item?.LatLng?.split(',')
      const distance = calculateDistanceRealtime(
        prevLocation.current?.latitude,
        prevLocation.current?.longitude,
        Number(convertLocation?.[0]),
        Number(convertLocation?.[1])
      )
      return distance < 0.6
    })
  }, [service?.data, prevLocation.current])

  const soundSos = useRef<any>(null)
  const soundStart = useRef<any>(null)

  useEffect(() => {
    soundSos.current = new Sound('sos.mp3', Sound.MAIN_BUNDLE, (error) => {
      if (error) {
        // console.log('failed to load the sound', error) debug
        return
      }
    })

    soundStart.current = new Sound('start.mpeg', Sound.MAIN_BUNDLE, (error) => {
      if (error) {
        // console.log('failed to load the sound', error) debug
        return
      }
    })
  }, [])

  useEffect(() => {
    HandleConfigBackgroundGeolocation({})

    socket.on(SocketChannel.RECEIVE_LOCATION, (dataLocation) => {
      dataLocation?.data?.users &&
        setData((prev) =>
          JSON.stringify(prev) !== JSON.stringify(dataLocation?.data?.users)
            ? dataLocation?.data?.users
            : prev
        )
      if (dataLocation?.data?.stops?.length) {
        const listStop50m = dataLocation?.data?.stops?.filter(
          (item: StopListType) => {
            if (
              item.location &&
              calculateDistanceRealtime(
                item.location[1],
                item.location[0],
                prevLocation.current?.latitude,
                prevLocation.current?.longitude
              ) <= distanceFilter50m
            ) {
              return item
            }
          }
        )

        const listStop10m = dataLocation?.data?.stops?.filter(
          (item: StopListType) => {
            if (
              item.location &&
              calculateDistanceRealtime(
                item.location[1],
                item.location[0],
                prevLocation.current?.latitude,
                prevLocation.current?.longitude
              ) <= distanceFilter10m
            ) {
              return item
            }
          }
        )

        if (listStop10m?.length) {
          stopIdAroundUser.current = listStop10m?.map(
            (item: StopListType) => item?.id
          )
          showModalServiceArrived.current = Boolean(
            stopIdAroundUser.current?.length
          )
          showModalServiceAhead.current = false
        } else if (listStop50m?.length) {
          stopIdAroundUser.current = listStop50m?.map(
            (item: StopListType) => item?.id
          )
          showModalServiceAhead.current = Boolean(
            stopIdAroundUser.current?.length
          )
          showModalServiceArrived.current = false
        } else {
          showModalServiceAhead.current = false
          showModalServiceArrived.current = false
        }
      }

      if (dataLocation?.data?.reports?.length) {
        totalReportAround.current = dataLocation?.data?.reports?.length
        for (let item of dataLocation?.data?.reports) {
          if (
            !showReportRef.current.showBannerReport &&
            !showReportRef.current.id.includes(item?.id)
          ) {
            showReportRef.current = {
              data: item,
              showBannerReport: true,
              id: [...showReportRef.current.id, item?.id],
            }
            break
          } else {
            if (
              showReportRef.current.showBannerReport &&
              item?.id === showReportRef.current.data?.id
            ) {
              showReportRef.current = {
                data: null,
                showBannerReport: false,
                id: showReportRef.current.id,
              }
              break
            }
          }
        }
      }
    })

    const onLocation = BackgroundGeolocation.onLocation(
      (location) => {
        const { latitude, longitude, speed, heading } = location.coords

        if (
          Number(prevLocation.current?.latitude.toFixed(5)) !==
            Number(latitude.toFixed(5)) &&
          Number(prevLocation.current?.longitude.toFixed(5)) !==
            Number(longitude.toFixed(5))
        ) {
          if (isRunningRef.current && Number(speed) > 0) {
            routePassed.current = [
              ...routePassed.current,
              [longitude, latitude],
            ]

            const newDistance = routePassed.current.reduce(
              (total, cur, index, arr) => {
                if (arr?.length - 1 === index) {
                  return total
                } else {
                  return (total += calculateDistanceRealtime(
                    cur?.[1],
                    cur?.[0],
                    arr[index + 1]?.[1],
                    arr[index + 1]?.[0]
                  ))
                }
              },
              0
            )

            avgSpeed.current = calculateAverageSpeed(
              avgSpeed.current,
              routePassed.current?.length,
              Number(speed)
            )

            setDistance((prev) => Number(newDistance.toFixed(2)) || prev)

            mapRef.current?.animateToRegion({
              latitude,
              longitude,
              latitudeDelta: zoomLevel.current.latitudeDelta,
              longitudeDelta: zoomLevel.current.longitudeDelta,
            })
          }

          socket.volatile.emit(SocketChannel.USER_CONNECTION, {
            user_id: account?.id,
            current_position: [longitude, latitude],
            mode: mobilityMode.current || MobilityModeType.Walk,
          })
        }

        if (!firstLocationRef.current) {
          firstLocationRef.current = {
            latitude: latitude,
            longitude: longitude,
          }
          routePassed.current = [[longitude, latitude]]
          setUserLocation((prev) => ({
            ...prev,
            latitude: latitude,
            longitude: longitude,
          }))
        } else if (
          Number(prevLocation.current?.latitude.toFixed(5)) !==
            Number(latitude.toFixed(5)) &&
          Number(prevLocation.current?.longitude.toFixed(5)) !==
            Number(longitude.toFixed(5))
        ) {
          setUserLocation((prev) => ({
            latitude: Number(speed) > 0 ? latitude : prev?.latitude,
            longitude: Number(speed) > 0 ? longitude : prev?.longitude,
            speed: Boolean(location?.odometer && Number(speed) > 0)
              ? Number(speed) * 3.6
              : prev?.speed,
            heading: Number(heading),
          }))
        }

        prevLocation.current = {
          latitude: latitude,
          longitude: longitude,
        }

        firstLoading && setFirstLoading(false)
      },
      () => {
        setFirstLoading(false)
        showToastError({
          title: t('toast.failed'),
          message: t('error.errorGetLocation'),
        })
      }
    )

    return () => {
      socket.emit(SocketChannel.USER_DISCONNECT, {
        user_id: account.id,
      })
      socket.off(SocketChannel.RECEIVE_LOCATION)
      onLocation.remove()
      BackgroundGeolocation.stop()
    }
  }, [])

  useEffect(() => {
    if (route?.params?.itemFeaturedShop) {
      setRouteLine([])
      setMarkerPoint((prev) => prev?.slice(0, 1))
      setSelectRouteLine(null)
      setOpenMobilityMode(false)
      handleOpenAndCloseBottomBar(false)
      mapRef.current?.animateToRegion({
        latitude: Number(route?.params?.itemFeaturedShop?.location?.[1]),
        longitude: Number(route?.params?.itemFeaturedShop?.location?.[0]),
        latitudeDelta: 0.0063,
        longitudeDelta: (0.0063 * width_screen) / height_screen,
      })
    }
  }, [route?.params?.itemFeaturedShop])

  useEffect(() => {
    if (account?.helpMe) {
      soundSos?.current?.play()
    }

    const handleAppStateChange = (nextAppState: string) => {
      if (nextAppState === 'active' && account?.helpMe) {
        soundSos?.current?.play()
      }
    }
    ///
    const subscription = AppState.addEventListener(
      'change',
      handleAppStateChange
    )

    const unsubcribe = navigation.addListener('focus', () => {
      setShowReportSheet(false)
    })
    handleGetTokenOneMap()

    return () => {
      subscription.remove()
      unsubcribe()
    }
  }, [])

  useEffect(() => {
    if (route?.params?.rideProcess && Boolean(route?.params?.typeProgress)) {
      handleOpenAndCloseBottomBar(false)
      setOpenPopupLaunch(false)
      setShowModalRun(true)
    } else if (route?.params?.rideProcess) {
      setOpenPopupLaunch(false)
      onPressEnd()
    }
  }, [route?.params?.rideProcess])

  useEffect(() => {
    if (!networkInfo?.isConnected) {
      showModalServiceAhead.current = false
      showModalServiceArrived.current = false
      stopIdAroundUser.current = []
      showReportRef.current = { data: null, id: [], showBannerReport: false }
      setData([])
      showToastError({
        title: t('toast.failed'),
        message: t('error.networkDisconnect'),
      })
    } else if (
      networkInfo?.isConnected &&
      prevLocation.current?.longitude &&
      prevLocation.current?.latitude
    ) {
      socket.emit(SocketChannel.USER_CONNECTION, {
        user_id: account?.id,
        current_position: [
          prevLocation.current?.longitude,
          prevLocation.current?.latitude,
        ],
        mode: mobilityMode.current || MobilityModeType.Walk,
      })
      showSuccessToast({
        title: t('toast.success'),
        message: t('success.networkConnect'),
      })
    }
  }, [networkInfo?.isConnected])

  const handleEndRide = useCallback(async () => {
    BackgroundGeolocation.changePace(false)
    isRunningRef.current = false
    showModalServiceAhead.current = false
    showModalServiceArrived.current = false
    stopIdAroundUser.current = []
    showReportRef.current = { data: null, id: [], showBannerReport: false }
    setShowModalRun(false)
    setRouteLine([])
    setSelectRouteLine(null)
    setMarkerPoint([])
    mobilityMode.current = ''
    setUserLocation((prev) => ({ ...prev, speed: 0 }))
    await removeRideProcess()
    await removeFormatTimeRide()
  }, [])

  const handleGetTokenOneMap = async () => {
    try {
      const authenticationOneMap = await fetch(ApiRoutes.GET_TOKEN_ONEMAP, {
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        method: 'POST',
        body: JSON.stringify({
          email: process.env.ONEMAP_EMAIL,
          password: process.env.ONEMAP_PASSWORD,
        }),
      })
      const authOneMapResult = await authenticationOneMap.json()
      tokenOneMap.current = authOneMapResult?.access_token
    } catch {
      showToastError({
        title: t('toast.failed'),
        message: t('error.errorToGetToken'),
      })
    }
  }

  const handleCreateRouteLine = async (
    coordStartPoint: number[],
    coordEndPoint: number[],
    type: MobilityModeType
  ) => {
    setLoading(true)
    const origin = `${coordStartPoint?.[1]}%2C${coordStartPoint?.[0]}`
    const destination = `${coordEndPoint?.[1]}%2C${coordEndPoint?.[0]}`
    const headers = {
      Authorization: `Bearer ${tokenOneMap.current}`,
    } // auth header with bearer token
    try {
      const createRouteLine = await fetch(
        `${
          ApiRoutes.ROUTE_ONEMAP
        }?start=${origin}&end=${destination}&routeType=${
          type === 'run' ? 'walk' : type
        }`,
        { headers }
      )
      const resultRouteLine = await createRouteLine.json()
      const decodeRouteGeometry = decode(resultRouteLine?.route_geometry)
      let coordinates: [number, number][] = []
      for (let i = 0; i <= decodeRouteGeometry?.length - 1; i++) {
        if (i === decodeRouteGeometry?.length - 1) {
          coordinates.push(decodeRouteGeometry?.[i])
        } else if (i === decodeRouteGeometry?.length - 2) {
          coordinates.push(
            ...calculateIntermediatePoints(
              decodeRouteGeometry?.[i],
              decodeRouteGeometry?.[i + 1]
            )
          )
        } else {
          coordinates.push(
            ...calculateIntermediatePoints(
              decodeRouteGeometry?.[i],
              decodeRouteGeometry?.[i + 1],
              decodeRouteGeometry?.[i + 2]
            )
          )
        }
      }
      setRouteLine([
        {
          routeGeometry: coordinates?.map((item) => ({
            latitude: item?.[0],
            longitude: item?.[1],
          })),
          routeInstruction: resultRouteLine?.route_instructions,
          routeSummary: resultRouteLine?.route_summary,
        },
      ])
      mapRef.current?.fitToCoordinates(
        coordinates?.map((item) => ({
          latitude: item?.[0],
          longitude: item?.[1],
        })),
        {
          edgePadding: {
            right: 50,
            bottom: 175,
            left: 50,
            top: 50,
          },
        }
      )
    } catch {
      showToastError({
        title: t('toast.failed'),
        message: t('error.errorRouteLine'),
      })
      setMarkerPoint([[userLocation?.longitude, userLocation?.latitude]])
    } finally {
      setLoading(false)
    }
  }

  const handleStartStop = useCallback(() => {
    isRunningRef.current = !isRunningRef.current
  }, [])

  const handlePressSos = useCallback(async () => {
    try {
      dispatch(storeHelpMe({ helpMe: true }))
      soundSos?.current?.setNumberOfLoops(-1)
      soundSos?.current?.play()
      await setSOS({ is_sos: SOS.Confirm, user_id: account?.id }).unwrap()
    } catch {
      showToastError({
        title: t('toast.failed'),
        message: t('error.errorPressSOS'),
      })
    }
  }, [])

  const handleOpenAndCloseBottomBar = (up: boolean) => {
    route?.params?.scrollViewRef?.current?.animate({
      from: {
        translateY: up ? 100 : 0,
      },
      to: {
        translateY: up ? 0 : 100,
      },
    })
  }

  const saveRideProcess = useCallback(
    async ({ distanceProgress }: { distanceProgress: number }) => {
      await storeRideProcess({
        distance: distanceProgress,
        avgSpeed: avgSpeed.current,
        mobilityMode: mobilityMode.current,
        routePassed: routePassed.current,
        coordinateKey: coordKey.current,
      })
    },
    []
  )

  const handleResponseSaveDistanceSuccess = ({
    status,
    coordinateKey,
  }: {
    status: string
    coordinateKey: string
  }) => {
    if (status === 'start') {
      coordKey.current = coordinateKey
    } else if (status === 'end') {
      routePassed.current = []
      coordKey.current = ''
      setModalEndRide(true)
      route?.params?.itemFeaturedShop &&
        navigation?.setParams({
          beforeScreen: route?.params?.beforeScreen,
          itemFeaturedShop: undefined,
        })
    }
  }

  const handleResponseSaveDistanceFail = () => {
    routePassed.current = []
    avgSpeed.current = 0
    !isRunningRef.current && setOpenPopupLaunch(true)
    route?.params?.itemFeaturedShop &&
      navigation?.setParams({
        beforeScreen: route?.params?.beforeScreen,
        itemFeaturedShop: undefined,
      })
    handleOpenAndCloseBottomBar(true)
  }

  const onPressEnd = useCallback(async () => {
    try {
      const resultSaveDistance = await saveDistance({
        time: formatDayTime(new Date()),
        status: 'end',
        coordinates: routePassed.current,
        coordinates_key: coordKey.current,
        distance: Number(distance.toFixed(2)),
        point: Math.floor(distance),
        is_complete: 1,
        mode: mobilityMode.current,
        avg_speed: avgSpeed.current,
        co2: Number((distance * 0.2).toFixed(2)),
      }).unwrap()
      resultSaveDistance?.content &&
        handleResponseSaveDistanceSuccess({
          status: resultSaveDistance?.content?.status,
          coordinateKey: resultSaveDistance?.content?.coordinates_key,
        })
    } catch {
      handleResponseSaveDistanceFail()
    } finally {
      handleEndRide()
      setDistance(0)
    }
  }, [distance])

  const onChooseMode = useCallback(
    async (type: MobilityModeType) => {
      try {
        BackgroundGeolocation.resetOdometer()
        HandleConfigBackgroundGeolocation({
          distanceFilter: Platform.select({
            android: DistanceFilterForEachMode[type],
            ios: DistanceFilterForRide[type],
          }),
        })
        BackgroundGeolocation.changePace(true)
        soundStart?.current?.play()
        mobilityMode.current = type
        setUserLocation((prev) => ({ ...prev, speed: 0 }))
        if (route?.params?.itemFeaturedShop?.location) {
          handleCreateRouteLine(
            [userLocation?.longitude, userLocation?.latitude],
            route?.params?.itemFeaturedShop?.location,
            MobilityModeType.Cycle
          )
        } else if (
          markerPoint?.length > 0 &&
          !Boolean(routeLine?.[0]?.routeGeometry?.length)
        ) {
          handleCreateRouteLine(
            [userLocation?.longitude, userLocation?.latitude],
            markerPoint?.[0],
            MobilityModeType.Cycle
          )
        }
        setOpenMobilityMode(false)
        setShowModalRun(true)
        const resultSaveDistance = await saveDistance({
          time: formatDayTime(new Date()),
          status: 'start',
          coordinates: [[userLocation?.longitude, userLocation?.latitude]],
          mode: type,
        }).unwrap()
        resultSaveDistance?.content &&
          handleResponseSaveDistanceSuccess({
            status: resultSaveDistance?.content?.status,
            coordinateKey: resultSaveDistance?.content?.coordinates_key,
          })
      } catch {}
    },
    [userLocation?.latitude, markerPoint, routeLine]
  )

  const onPressMobilityMode = useCallback(() => {
    setOpenPopupLaunch(false)
    handleOpenAndCloseBottomBar(false)
    setOpenMobilityMode(true)
  }, [])

  const onPressCancelSos = useCallback(() => {
    Promise.all([
      dispatch(storeHelpMe({ helpMe: false })),
      soundSos?.current?.stop(),
      dispatch(storeUserNeedHelp({ userNeedHelp: false })),
    ])
    setSOS({ is_sos: SOS.Cancel, user_id: account?.id })
  }, [])

  const onPressSelectAtStartLocation = useCallback((stopInfo: StopListType) => {
    stopInfoRef.current = stopInfo
    setShowSelectRoute(true)
  }, [])

  const onPressShowReportBottomSheet = useCallback(() => {
    reportBottomSheetRef.current?.present()
  }, [])

  const handleLocationReport = useCallback(() => {
    return {
      latitude: prevLocation.current?.latitude,
      longitude: prevLocation.current?.longitude,
    }
  }, [])

  const onPressShareMoment = useCallback(() => {
    navigation.navigate('ShareJoy', {
      location: prevLocation.current,
      mode: mobilityMode.current,
    })
    setShowReportSheet(true)
  }, [])

  const onPressMyPosition = useCallback(
    () =>
      mapRef.current?.animateToRegion({
        latitude: prevLocation.current?.latitude,
        longitude: prevLocation.current?.longitude,
        latitudeDelta: 0.0063,
        longitudeDelta: (0.0063 * width_screen) / height_screen,
      }),
    []
  )

  const onPressSearch = useCallback(() => {
    handleOpenAndCloseBottomBar(false)
    setShowSelectRoute(true)
  }, [])

  return (
    <View style={styles.flex_1}>
      {(firstLoading || loading) && (
        <View style={styles.loading}>
          <ActivityIndicator size={'large'} color={Colors.white} />
        </View>
      )}
      {!firstLoading && (
        <MapUI
          dataPOI={dataPOI?.content}
          mapRef={mapRef}
          itemFeaturedShop={route?.params?.itemFeaturedShop}
          markerPoint={markerPoint}
          routeLine={routeLine}
          selectPOI={selectPOI as POIName}
          selectRouteLine={selectRouteLine}
          showSearch={showSelectRoute}
          userLocation={firstLocationRef.current as LatLng}
          t={t}
          zoomLevel={zoomLevel}
          onPress={onPressMobilityMode}
          setMarkerPoint={setMarkerPoint}
          renderIcon={
            <ServiceAroundUser
              reportList={reportList}
              stopList={stopList}
              idReportSelected={idReportSelected}
              detailReportBottomSheetRef={detailReportBottomSheetRef}
              t={t}
              onPress={onPressMobilityMode}
              onPressSelectAtStartLocation={onPressSelectAtStartLocation}
            />
          }
        >
          {data?.map((e, index) => (
            <Marker
              key={index}
              id={`marker${index}`}
              coordinate={{
                latitude: e?.current_position?.[1],
                longitude: e?.current_position?.[0],
              }}
              children={
                <View
                  style={{
                    alignItems: 'center',
                  }}
                >
                  {Boolean(e?.is_sos) && (
                    <Injured height={28 * scaleH} width={32 * scaleW} />
                  )}
                  <FastImage
                    source={{
                      uri: e?.icon_path,
                      cache: FastImage.cacheControl.immutable,
                    }}
                    style={styles.imageUserOnMap}
                  />
                </View>
              }
            />
          ))}
          {Boolean(routePassed.current?.length) && (
            <Polyline
              coordinates={routePassed.current?.map((item) => ({
                latitude: item?.[1],
                longitude: item?.[0],
              }))}
              strokeColor={Colors.lineMap}
              strokeWidth={8}
              style={{ zIndex: 1000 }}
            />
          )}
          {selectPOI === ServiceListType.AEDs &&
            sortAedLocation?.map((item, index) => (
              <Marker
                key={index}
                coordinate={{
                  latitude: Number(item?.LatLng?.split(',')?.[0]),
                  longitude: Number(item?.LatLng?.split(',')?.[1]),
                }}
              >
                <Image
                  source={{
                    uri: imageAedLocation,
                  }}
                  style={{ width: 40, height: 40 }}
                />
              </Marker>
            ))}
          <Marker
            coordinate={userLocation}
            tracksViewChanges={false}
            anchor={{ x: 0.5, y: 0.5 }}
            rotation={userLocation?.heading || 0}
            flat={true}
          >
            <UserLocationIcon />
          </Marker>
        </MapUI>
      )}
      <ResourceContainer
        t={t}
        showModalRun={showModalRun}
        showReportRef={showReportRef.current}
        location={firstLocationRef.current as LatLng}
      />
      <ButtonsContainer
        showModalRun={showModalRun}
        handlePressSos={handlePressSos}
        onPressShareMoment={onPressShareMoment}
        reportBottomSheetRef={onPressShowReportBottomSheet}
        onPressMyPosition={onPressMyPosition}
      />
      {data?.find((item) => item?.is_sos && item?.id !== account?.id) &&
        showModalRun && <BannerSOS t={t} />}
      {/* {showSearch && (
        <SearchBox
          t={t}
          setShowSelectRoute={setShowSelectRoute}
          setShowSearch={setShowSearch}
          handleOpenAndCloseBottomBar={handleOpenAndCloseBottomBar}
          onChooseLocation={(item) => {
            Keyboard.dismiss()
            setMarkerPoint([[Number(item?.LONGITUDE), Number(item?.LATITUDE)]])
            setShowSearch(false)
            mapRef.current?.animateToRegion({
              latitude: Number(item?.LATITUDE),
              longitude: Number(item?.LONGITUDE),
              latitudeDelta: 0.0063,
              longitudeDelta: (0.0063 * width_screen) / height_screen,
            })
          }}
        />
      )} */}
      {showSelectRoute && (
        <SelectRouteBox
          t={t}
          userLocation={userLocation}
          onPressItem={(
            item: number[][],
            type: 'origin' | 'destination' | 'both',
            selectRoute: RouteLineOneMapType
          ) => {
            setMarkerPoint(
              type === 'origin'
                ? [item[0]]
                : type === 'destination'
                ? [item[1]]
                : item
            )
            setSelectRouteLine(selectRoute)
            setRouteLine([selectRoute])
            mapRef.current?.fitToCoordinates(selectRoute?.routeGeometry, {
              edgePadding: {
                right: 50,
                bottom: 175,
                left: 50,
                top: 50,
              },
            })
            setShowSelectRoute(false)
          }}
          setShowSelectRoute={setShowSelectRoute}
          setSelectRouteLine={setSelectRouteLine}
          tokenOneMap={tokenOneMap?.current as string}
          itemFeaturedShop={
            route?.params?.itemFeaturedShop ??
            (stopInfoRef.current as StopListType)
          }
          handleOpenAndCloseBottomBar={handleOpenAndCloseBottomBar}
        />
      )}
      {(Boolean(routeLine?.length) || route?.params?.itemFeaturedShop) &&
      !showModalRun ? (
        <TouchableOpacity
          style={styles.goBack}
          onPress={() => {
            if (route?.params?.itemFeaturedShop) {
              navigation?.setParams({
                beforeScreen: route?.params?.beforeScreen,
                itemFeaturedShop: undefined,
              })
              setOpenMobilityMode(!openPopupLaunch)
              handleOpenAndCloseBottomBar(true)
            }
            setMarkerPoint([])
            setSelectRouteLine(null)
            setRouteLine([])
          }}
        >
          <GoBackFilled />
        </TouchableOpacity>
      ) : (
        !route?.params?.itemFeaturedShop &&
        !showSelectRoute && (
          <FilterPOI
            POI={POI}
            condition={
              !showModalRun &&
              !route?.params?.itemFeaturedShop &&
              !showSelectRoute
            }
            onPressSearch={onPressSearch}
            selectPOI={selectPOI}
            setSelectPOI={setSelectPOI}
          />
        )
      )}
      {!loading && (showModalRun || account?.helpMe) && (
        <ModalRun
          t={t}
          onPressGo={handleStartStop}
          speed={isRunningRef.current ? userLocation?.speed : 0}
          distance={distance}
          showModalSos={account?.helpMe as boolean}
          onCloseSos={onPressCancelSos}
          soundSos={soundSos}
          loading={saveDistanceResult.isLoading}
          mobilityMode={mobilityMode.current as MobilityModeType}
          selectPOI={selectPOI}
          onPressEnd={onPressEnd}
          showReportSheet={showReportSheet}
          saveRideProcess={saveRideProcess}
          navigation={navigation}
          stopList={
            stopList?.content?.filter((item) =>
              stopIdAroundUser.current?.includes(String(item?.id))
            ) as StopListType[]
          }
          showModalServiceArrived={showModalServiceArrived.current}
          showModalServiceAhead={showModalServiceAhead.current}
        />
      )}
      {route?.params?.itemFeaturedShop &&
        !openMobilityMode &&
        !showModalRun &&
        !Boolean(routeLine?.length) && (
          <DetailShopBottomSheet
            t={t}
            data={route?.params?.itemFeaturedShop as any}
            setOpenMobilityMode={setOpenMobilityMode}
            setShowSelectRoute={setShowSelectRoute}
          />
        )}
      <ReportBottomSheet
        t={t}
        reportBottomSheetRef={reportBottomSheetRef}
        setShowReportSheet={setShowReportSheet}
        getLocationReport={handleLocationReport}
      />
      <DetailReportBottomSheet
        t={t}
        detailReportBottomSheetRef={detailReportBottomSheetRef}
        setShowReportSheet={setShowReportSheet}
        id={idReportSelected}
      />
      {openModalEndRide && (
        <ModalFinishRide
          open={openModalEndRide}
          onClose={() => {
            avgSpeed.current = 0
            setModalEndRide(false)
            setOpenPopupLaunch(true)
            handleOpenAndCloseBottomBar(true)
          }}
          t={t}
          data={{
            ...saveDistanceResult?.data?.content,
            avgSpeed: avgSpeed.current,
          }}
          onShare={(uri) => {
            avgSpeed.current = 0
            setModalEndRide(false)
            handleOpenAndCloseBottomBar(true)
            navigation.navigate('ShareJoy', {
              location: userLocation,
              selectLocationJoy: [
                userLocation?.longitude,
                userLocation?.latitude,
              ],
              routeMap: {
                distance: saveDistanceResult?.data?.content?.distance,
                time: handleTotalTime(
                  saveDistanceResult?.data?.content?.time_start,
                  saveDistanceResult?.data?.content?.time
                ),
                uriMap: uri,
              },
              images: [{ uri, type: 'imageRoute' }],
              setShowReportSheet,
              mode: saveDistanceResult?.data?.content?.mode,
            })
            setOpenPopupLaunch(true)
          }}
        />
      )}
      {openMobilityMode && (
        <SelectMobilityMode
          t={t}
          onClose={() => {
            setOpenMobilityMode(false)
            !route?.params?.itemFeaturedShop &&
              handleOpenAndCloseBottomBar(true)
            !route?.params?.itemFeaturedShop && setOpenPopupLaunch(true)
          }}
          onChooseMode={onChooseMode}
        />
      )}
      {Boolean(userLocation?.latitude) &&
        Boolean(userLocation?.longitude) &&
        openPopupLaunch &&
        !route?.params?.itemFeaturedShop && (
          <PopupLaunch
            t={t}
            userAround={data?.length ?? 0}
            reportAround={totalReportAround.current}
            onPressMobilityMode={onPressMobilityMode}
          />
        )}
    </View>
  )
}

export default OneMapRideScreen

const styles = StyleSheet.create({
  goBack: {
    position: 'absolute',
    top: Platform.select({
      ios: (handleCheckOfOldDevice() ? 37 : 48) * scaleH,
      android: 40 * scaleH,
    }),
    left: 10,
    borderRadius: 20,
    backgroundColor: 'white',
    shadowColor: Colors.text,
    elevation: 5,
    shadowOffset: { width: -2, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  imageUserOnMap: {
    height: 58 * scaleH,
    width: 58 * scaleW,
    borderRadius: 30,
  },
  flex_1: {
    flex: 1,
  },
  loading: {
    position: 'absolute',
    width: width_screen,
    height: height_screen,
    backgroundColor: 'rgba(0,0,0,.3)',
    zIndex: 1000,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
})
