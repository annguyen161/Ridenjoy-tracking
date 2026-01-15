import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  ActivityIndicator,
  AppState,
  Image,
  Platform,
  StyleSheet,
  View,
} from 'react-native'
import MapView, { LatLng, Marker, Region } from 'react-native-maps'
import BackgroundGeolocation from 'react-native-background-geolocation'
import { useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'
import Sound from 'react-native-sound'
import FastImage from 'react-native-fast-image'
import { RootStackScreenProps } from '../../../@types/navigation'
import { Colors } from '../../theme/Variables'
import { showToastError } from '../../ultis/toastUtil'
import { accountSelector } from '../../store/selector/AccountSelector'
import {
  height_screen,
  scaleH,
  scaleW,
  width_screen,
} from '../../ultis/Dimensions'
import { UserLocationIcon } from '../../theme/svgs'
import { ModalCollectPoint } from './components/ModalCollectPoint'
import { ModalSos } from '../Ride/components/ModalSos'
import {
  calculateDistanceRealtime,
  calculateDistanceRealtimeInMeter,
} from '../../ultis/MathUtils'
import { ModalEndRide } from './components/ModalEndRide'
import {
  DataEndRideEvent,
  useEndRideEventMutation,
} from '../../services/modules/event'
import {
  DistanceFilterForChallenge,
  DistanceFilterForEachMode,
  SocketChannel,
  distanceCollectPoint15m,
  distanceFilter10m,
  distanceFilter50m,
  imageAedLocation,
} from '../../ultis/constantUtil'
import BottomSheet, { BottomSheetModal } from '@gorhom/bottom-sheet'
import { ReportBottomSheet } from '../Ride/components/ReportBottomSheet'
import { SelectMobilityMode } from '../OneMap/components/SelectMobilityMode'
import { MobilityModeType } from '../OneMap/components/SelectRouteBox'
import {
  EventCoordinate,
  POIName,
  UserOnMaps,
  ZoomLevelType,
} from '../../../@types/type'
import {
  ListReportType,
  useListReportQuery,
  usePoiListQuery,
  useSetSOSMutation,
} from '../../services/modules/ride'
import { storeHelpMe, storeUserNeedHelp } from '../../store/account'
import { SOS } from '../Ride/RideScreen'
import { StopListType, useStopListQuery } from '../../services/modules/enjoy'
import {
  getChallengesRide,
  removeChallengesRide,
  removeFormatTimeChallenge,
  storeChallengesRide,
} from '../../ultis/LocalStorageUtils'
import { DetailEventType } from '../../../@types/type'
import { PopupLaunch } from '../OneMap/components/PopupLaunch'
import { TypeProgressEvent } from '../Home/components/Home'
import { MapUICollectPoint } from './components/MapUICollectPoint'
import { ServiceAroundUserCollectPoint } from './components/ServiceAroundUserCollectPoint'
import { ButtonsContainer } from '../OneMap/components/ButtonsContainer'
import { ResourceContainer } from '../OneMap/components/ResourceContainer'
import { DetailReportBottomSheet } from '../Ride/components/DetailReportBottomSheet'
import { serviceSelector } from '../../store/selector/ServiceSelector'
import { ServiceListType } from '../OneMap/components/MapUI'
import { FilterPOI } from './components/FilterPOI'
import { ListPoint } from './components/ListPoint'
import { HandleConfigBackgroundGeolocation } from '../../ultis/ConfigGeolocationUtils'
import { HeaderCollectPoint } from './components/HeaderCollectPoint'
import { socket } from '../../services/socket'
import { networkSelector } from '../../store/selector/NetworkSelector'
import { BannerSOS } from '../Ride/components/BannerSOS'
import { Injured } from '../../theme/svgs/Injured'

export type ProgressEvent = {
  detailEvent: DetailEventType
} & DataEndRideEvent

const CollectPointScreen = ({
  route,
  navigation,
}: RootStackScreenProps<'CollectPoint'>) => {
  const { t } = useTranslation()
  const account = useSelector(accountSelector)
  const { data: dataPOI } = usePoiListQuery()
  const [userLocation, setUserLocation] = useState<
    { speed: number; heading: number; distance: number } & LatLng
  >({
    latitude: 0,
    longitude: 0,
    speed: 0,
    heading: 0,
    distance: 0,
  })
  const [loading, setLoading] = useState<boolean>(true)
  const [openMobilityMode, setOpenMobilityMode] = useState<boolean>(false)
  const collectedPoint = useRef<number>(0)
  const [openModalEndRide, setModalEndRide] = useState<boolean>(false)
  const [openPopupLaunch, setOpenPopupLaunch] = useState<boolean>(true)
  const [selectPOI, setSelectPOI] = useState<POIName | string>('')
  const [reRenderCoordinate, setReRenderCoordinate] = useState<boolean>(false)
  const isRunningRef = useRef<boolean>(false)
  const coordinatePointNotCollected = useRef<number[][]>(
    route?.params?.pointNotCollected || []
  )
  const coordinatePointCollected = useRef<number[][]>(
    route?.params?.pointCollected || []
  )
  const mapRef = useRef<MapView | null>(null)
  const reportBottomSheetRef = useRef<BottomSheet>(null)
  const routePassed = useRef<[number, number][]>(
    route?.params?.dataSaveProcess?.routePassed ?? []
  )
  const userMobilityMode = useRef<MobilityModeType>(
    route?.params?.dataSaveProcess?.mode as MobilityModeType
  )
  const [endRideEvent, endRideEventResult] = useEndRideEventMutation()
  const [data, setData] = useState<UserOnMaps[]>([])
  const showReportRef = useRef<{
    data: ListReportType | null
    showBannerReport: boolean
    id: string[]
  }>({ data: null, showBannerReport: false, id: [] })
  const [setSOS] = useSetSOSMutation()
  const showModalServiceAhead = useRef<boolean>(false)
  const showModalServiceArrived = useRef<boolean>(false)
  const { data: reportList } = useListReportQuery()
  const { data: stopList } = useStopListQuery({
    page: 1,
  })
  const [showGoBack, setShowGoBack] = useState<boolean>(true)
  const [showReportSheet, setShowReportSheet] = useState<boolean>(false)
  const [showIcon, setShowIcon] = useState<boolean>(true)
  const firstLocationRef = useRef<LatLng | null>(null)
  const idReportSelected = useRef<string>('')
  const detailReportBottomSheetRef = useRef<BottomSheetModal | null>(null)
  const dispatch = useDispatch()
  const service = useSelector(serviceSelector)
  const zoomLevel = useRef<ZoomLevelType>({
    latitudeDelta: 0.0063,
    longitudeDelta: (0.0063 * width_screen) / height_screen,
  })
  const stopIdAroundUser = useRef<string[]>([])
  const prevLocation = useRef<LatLng>({ longitude: 0, latitude: 0 })
  const networkInfo = useSelector(networkSelector)

  const sortAedLocation = useMemo(() => {
    return service?.data?.filter((item) => {
      const convertLocation = item?.LatLng?.split(',')
      const distance = calculateDistanceRealtime(
        prevLocation.current?.latitude,
        prevLocation.current?.longitude,
        Number(convertLocation?.[0]),
        Number(convertLocation?.[1])
      )
      if (distance < 0.6) {
        return item
      }
    })
  }, [])

  let soundSos = useRef<any>(null)
  let soundStart = useRef<any>(null)
  const soundCollect = useRef<any>(null)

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

    soundCollect.current = new Sound(
      'collect.m4a',
      Sound.MAIN_BUNDLE,
      (error) => {
        if (error) {
          // console.log('failed to load the sound', error) debug
          return
        }
      }
    )
  }, [])

  const calculateDistance = useCallback(
    (latitude: number, longitude: number, item: number[]) => {
      return calculateDistanceRealtimeInMeter(
        latitude,
        longitude,
        item[1],
        item[0]
      )
    },
    []
  )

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

    socket.on(SocketChannel.EVENT, (coordinates) => {
      if (coordinates?.data?.[route?.params?.detailEvent?.id as string]) {
        const stringifyData = coordinates?.data?.[
          route?.params?.detailEvent?.id as string
        ]
          .map((item: EventCoordinate) => item?.old_coord)
          ?.filter((item: EventCoordinate) => item)

        const stringifyCollectedPoint = coordinatePointCollected.current?.map(
          (item) => JSON.stringify(item)
        )
        const stringifyNotCollectPoint =
          coordinatePointNotCollected.current?.map((item) =>
            JSON.stringify(item)
          )

        const collectedPointAfterChange = stringifyCollectedPoint?.map((item) =>
          stringifyData?.includes(item)
            ? coordinates?.data?.[
                route?.params?.detailEvent?.id as string
              ]?.find((record: EventCoordinate) => record?.old_coord === item)
                ?.new_coord // update + create
            : JSON.parse(item)
        )

        const notCollectPointAfterChange = stringifyNotCollectPoint?.map(
          (item) =>
            stringifyData?.includes(item)
              ? coordinates?.data?.[
                  route?.params?.detailEvent?.id as string
                ]?.find((record: EventCoordinate) => record?.old_coord === item)
                  ?.new_coord // update + create
              : JSON.parse(item)
        )

        coordinatePointCollected.current = collectedPointAfterChange?.filter(
          //filter delete point
          (item) => item
        )

        coordinatePointNotCollected.current = notCollectPointAfterChange
          ?.filter((item) => item) //filter delete point
          ?.concat(
            coordinates?.data?.[route?.params?.detailEvent?.id as string]
              ?.filter((item: EventCoordinate) => !item?.old_coord)
              ?.map((item: EventCoordinate) => item?.new_coord)
          ) //and create new point

        setReRenderCoordinate(true)
      }
    })

    const onLocation = BackgroundGeolocation.onLocation(
      async (location) => {
        const { latitude, longitude, speed, heading } = location.coords

        if (
          Number(prevLocation.current?.latitude.toFixed(5)) !==
            Number(latitude.toFixed(5)) &&
          Number(prevLocation.current?.longitude.toFixed(5)) !==
            Number(longitude.toFixed(5))
        ) {
          socket.volatile.emit(SocketChannel.USER_CONNECTION, {
            user_id: account?.id,
            current_position: [longitude, latitude],
            mode: userMobilityMode.current || MobilityModeType.Walk,
          })

          if (isRunningRef.current && Number(speed) > 0) {
            routePassed.current = [
              ...routePassed.current,
              [longitude, latitude],
            ]

            mapRef.current?.animateToRegion({
              latitude,
              longitude,
              latitudeDelta: zoomLevel.current.latitudeDelta,
              longitudeDelta: zoomLevel.current.longitudeDelta,
            })

            for (
              let i = coordinatePointNotCollected.current.length - 1;
              i >= 0;
              i--
            ) {
              const distanceToJoyPoint = calculateDistance(
                latitude,
                longitude,
                coordinatePointNotCollected.current?.[i]
              )

              if (Math.floor(distanceToJoyPoint) <= distanceCollectPoint15m) {
                coordinatePointCollected.current = [
                  ...coordinatePointCollected.current,
                  coordinatePointNotCollected.current?.[i],
                ]

                coordinatePointNotCollected.current =
                  coordinatePointNotCollected.current.filter(
                    (_, ind) => ind !== i
                  )

                userMobilityMode?.current === MobilityModeType.Cycle
                  ? soundCollect.current?.play()
                  : soundStart.current?.play()
                collectedPoint.current = collectedPoint.current + 1
              }
            }
          }
        }

        if (!firstLocationRef.current) {
          firstLocationRef.current = {
            latitude: latitude,
            longitude: longitude,
          }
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
            distance:
              Number((location?.odometer / 1000).toFixed(2)) ?? prev?.distance,
          }))
        }

        prevLocation.current = {
          latitude: location?.coords?.latitude,
          longitude: location?.coords?.longitude,
        }

        loading && setLoading(false)
      },
      () => {
        showToastError({
          title: t('toast.failed'),
          message: t('error.errorGetLocation'),
        })
        setLoading(false)
      }
    )

    return () => {
      socket.emit(SocketChannel.USER_DISCONNECT, {
        userId: account.id,
      })
      socket.off(SocketChannel.RECEIVE_LOCATION)
      socket.off(SocketChannel.EVENT)
      onLocation.remove()
      BackgroundGeolocation.stop()
    }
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

  const handleEndRide = useCallback(async () => {
    if (!endRideEventResult.isLoading) {
      BackgroundGeolocation.changePace(false)
      setModalEndRide(true)
      showReportRef.current = { data: null, id: [], showBannerReport: false }
      showModalServiceAhead.current = false
      showModalServiceArrived.current = false
      stopIdAroundUser.current = []
      endRideEvent({
        leader_board_id: route?.params?.leaderBoardId,
        distance: userLocation.distance,
        j_coin: Math.floor(userLocation.distance),
        point_not_collected: coordinatePointNotCollected.current,
        point_collected: coordinatePointCollected.current,
        co2: Number((userLocation.distance * 0.2).toFixed(2)),
      })
      await removeChallengesRide()
      await removeFormatTimeChallenge()
    }
  }, [userLocation.distance, userLocation.speed])

  useEffect(() => {
    const handleSaveProgressEvent = async () => {
      const progressEventRaw = await getChallengesRide()
      if (route?.params?.typeProgress === TypeProgressEvent.End) {
        setOpenMobilityMode(false)
        if (progressEventRaw) {
          const { detailEvent, ...progressEvent } = JSON.parse(
            progressEventRaw as string
          )
          await endRideEvent(progressEvent)
          await removeChallengesRide()
        }
      } else {
        if (progressEventRaw) {
          const { point_not_collected, point_collected, joy_point } =
            JSON.parse(progressEventRaw as string)
          coordinatePointNotCollected.current = point_not_collected
          coordinatePointCollected.current = point_collected
          collectedPoint.current = joy_point
          setOpenPopupLaunch(false)
          setShowGoBack(false)
        }
      }
    }

    handleSaveProgressEvent()
  }, [route?.params?.typeProgress])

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

    return () => {
      subscription.remove()
      unsubcribe()
    }
  }, [])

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
        mode: userMobilityMode.current || MobilityModeType.Walk,
      })
    }
  }, [networkInfo?.isConnected])

  const saveProgressChallenges = useCallback(
    async ({
      distanceProgress,
      joy_point,
    }: {
      distanceProgress: number
      joy_point: number
    }) => {
      await storeChallengesRide({
        detailEvent: route?.params?.detailEvent as DetailEventType,
        leader_board_id: route?.params?.leaderBoardId,
        distance: distanceProgress,
        joy_point: joy_point,
        j_coin: Math.floor(distanceProgress),
        point_not_collected: coordinatePointNotCollected.current,
        point_collected: coordinatePointCollected.current,
        mode: userMobilityMode.current as string,
        routePassed: routePassed.current,
      })
    },
    []
  )

  const onPressPOI = useCallback(() => {
    setOpenPopupLaunch(false)
    setOpenMobilityMode(true)
  }, [])

  const onPressShareMoment = useCallback(() => {
    navigation.navigate('ShareJoy', {
      location: prevLocation.current,
      mode: userMobilityMode.current,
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

  const onPressShowReportBottomSheet = useCallback(() => {
    reportBottomSheetRef.current?.present()
  }, [])

  const handleGetZoom = (e?: Region) => {
    zoomLevel.current = {
      longitudeDelta: e?.longitudeDelta ?? 0,
      latitudeDelta: e?.latitudeDelta ?? 0,
    }
    let calZoom = Math.round(
      Math.log(360 / Number(e?.longitudeDelta)) / Math.LN2
    ) // calculate zoom level from longitudeDelta
    setShowIcon((calZoom || 16) > 15)
  }

  const handleLocationReport = useCallback(() => {
    return {
      latitude: prevLocation.current?.latitude,
      longitude: prevLocation.current?.longitude,
    }
  }, [])

  return (
    <View style={styles.flex_1}>
      {loading ? (
        <View style={styles.loading}>
          <ActivityIndicator size={'large'} color={Colors.white} />
        </View>
      ) : (
        <MapView
          ref={mapRef}
          mapType="none"
          style={styles.flex_1}
          initialRegion={{
            latitude: Number(firstLocationRef.current?.latitude),
            longitude: Number(firstLocationRef.current?.longitude),
            latitudeDelta: 0.0063,
            longitudeDelta: (0.0063 * width_screen) / height_screen,
          }}
          onRegionChange={handleGetZoom}
        >
          {showIcon && (
            <ServiceAroundUserCollectPoint
              reportList={reportList}
              stopList={stopList}
              idReportSelected={idReportSelected}
              detailReportBottomSheetRef={detailReportBottomSheetRef}
              t={t}
              onPress={onPressPOI}
            />
          )}
          <MapUICollectPoint
            t={t}
            selectPOI={selectPOI as POIName}
            dataPOI={dataPOI?.content}
            userLocation={firstLocationRef.current as LatLng}
            zoomLevel={zoomLevel}
            onPressPoi={onPressPOI}
          />
          {data?.map((e, index) => (
            <Marker
              key={String(index)}
              id={`marker${index}`}
              coordinate={{
                latitude: e?.current_position?.[1],
                longitude: e?.current_position?.[0],
              }}
            >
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
            </Marker>
          ))}
          {selectPOI === ServiceListType.AEDs &&
            sortAedLocation?.map((item, index) => (
              <Marker
                key={index}
                coordinate={{
                  latitude: Number(item?.LatLng?.split(',')?.[0]),
                  longitude: Number(item?.LatLng?.split(',')?.[1]),
                }}
                children={
                  <Image
                    source={{
                      uri: imageAedLocation,
                    }}
                    style={{ width: 40, height: 40 }}
                  />
                }
              />
            ))}
          <Marker
            coordinate={userLocation}
            tracksViewChanges={false}
            style={{
              transform: [{ rotateZ: `${Number(userLocation?.heading)}deg` }],
            }}
          >
            <UserLocationIcon />
          </Marker>
          <ListPoint
            coordinatePointCollected={coordinatePointCollected.current}
            coordinatePointNotCollected={coordinatePointNotCollected.current}
            reRenderCoordinate={reRenderCoordinate}
            setReRenderCoordinate={setReRenderCoordinate}
          />
        </MapView>
      )}
      <ButtonsContainer
        handlePressSos={handlePressSos}
        showModalRun={
          !openPopupLaunch && !openModalEndRide && !openMobilityMode
        }
        reportBottomSheetRef={onPressShowReportBottomSheet}
        onPressShareMoment={onPressShareMoment}
        onPressMyPosition={onPressMyPosition}
        collectPoint
      />
      <ResourceContainer
        t={t}
        showModalRun={
          !openPopupLaunch && !openModalEndRide && !openMobilityMode
        }
        showReportRef={showReportRef.current}
        location={firstLocationRef.current as LatLng}
        collectPoint
      />
      <FilterPOI selectPOI={selectPOI as POIName} setSelectPOI={setSelectPOI} />
      <HeaderCollectPoint
        account={account}
        showGoBack={showGoBack}
        navigation={navigation}
        title={route?.params?.detailEvent?.challenge_banner?.title as string}
        description={
          route?.params?.detailEvent?.challenge_banner?.description as string
        }
      />
      {data?.find((item) => item?.is_sos && item?.id !== account?.id) &&
        !openPopupLaunch &&
        !openModalEndRide &&
        !openMobilityMode && <BannerSOS t={t} />}
      {!openPopupLaunch && !openModalEndRide && !openMobilityMode && (
        <ModalCollectPoint
          t={t}
          detailModal={{
            speed: userLocation.speed,
            distance: userLocation.distance,
          }}
          collectedPoint={collectedPoint.current}
          isRunningRef={isRunningRef}
          onPressEndRide={handleEndRide}
          loading={endRideEventResult?.isLoading}
          userMobilityMode={userMobilityMode.current as MobilityModeType}
          saveProgressChallenges={saveProgressChallenges}
          showReportSheet={showReportSheet}
          navigation={navigation}
          stopList={
            stopList?.content?.filter((item) =>
              stopIdAroundUser.current?.includes(String(item?.id))
            ) as StopListType[]
          }
          showModalServiceAhead={showModalServiceAhead.current}
          showModalServiceArrived={showModalServiceArrived.current}
        />
      )}
      {account?.helpMe && (
        <ModalSos
          open={account?.helpMe}
          onClose={() => {
            dispatch(storeHelpMe({ helpMe: false }))
            soundSos?.current?.stop()
            dispatch(storeUserNeedHelp({ userNeedHelp: false }))
            setSOS({ is_sos: SOS.Cancel, user_id: account?.id })
          }}
          onPauseSound={() => soundSos?.current?.pause()}
        />
      )}
      {openModalEndRide && (
        <ModalEndRide
          t={t}
          distance={userLocation.distance}
          collectedPoint={
            route?.params?.typeProgress === TypeProgressEvent.End
              ? route?.params?.joyPoint
              : collectedPoint.current
          }
          onPress={() => {
            navigation.replace('LeaderBoard', {
              detailEvent: route?.params?.detailEvent as DetailEventType,
            })
            if (!route?.params?.dataSaveProcess) {
              navigation.pop(1)
            }
          }}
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
      {openMobilityMode &&
        route?.params?.typeProgress !== TypeProgressEvent.End && (
          <SelectMobilityMode
            t={t}
            onClose={() => {
              setOpenMobilityMode(false)
              setOpenPopupLaunch(true)
            }}
            onChooseMode={(type) => {
              HandleConfigBackgroundGeolocation({
                distanceFilter: Platform.select({
                  android: DistanceFilterForChallenge[type],
                  ios: DistanceFilterForEachMode[type],
                }),
              })
              BackgroundGeolocation.resetOdometer()
              BackgroundGeolocation.changePace(true)
              soundStart?.current?.play()
              userMobilityMode.current = type
              setUserLocation((prev) => ({ ...prev, speed: 0, distance: 0 }))
              setOpenMobilityMode(false)
              setShowGoBack(false)
            }}
          />
        )}
      {Boolean(userLocation?.latitude) &&
        Boolean(userLocation?.longitude) &&
        openPopupLaunch && (
          <PopupLaunch
            t={t}
            userAround={Number(data?.length)}
            reportAround={Number(reportList?.content?.length)}
            onPressMobilityMode={onPressPOI}
          />
        )}
    </View>
  )
}

export default CollectPointScreen

const styles = StyleSheet.create({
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
    zIndex: 100,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
})
