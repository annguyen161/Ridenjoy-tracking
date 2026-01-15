import React, { useEffect, useRef, useState } from 'react'
import {
  Box,
  CloseIcon,
  HStack,
  Input,
  Pressable,
  View,
  VStack,
} from 'native-base'
import {
  FlatList,
  Keyboard,
  Linking,
  Platform,
  StyleSheet,
  TouchableOpacity,
} from 'react-native'
import { LatLng } from 'react-native-maps'
import {
  handleCheckOfOldDevice,
  height_screen,
  scaleH,
  scaleW,
  width_screen,
} from '../../../ultis/Dimensions'
import { Colors } from '../../../theme/Variables'
import {
  DestinationIcon,
  GoBack,
  GoBackFilled,
  LocationIcon,
  SwitchRouteIcon,
} from '../../../theme/svgs'
import { SafeAreaViewCustom, ScrollView, Text } from '../../../components'
import { RouteLineOneMapType, SearchOneMapType } from '../../../../@types/type'
import { showToastError } from '../../../ultis/toastUtil'
import { ItemSearchLocation } from '../../Ride/components/ItemSearchLocation'
import { ItemRoute } from './ItemRoute'
import { ApiRoutes } from '../../../services/config'
import { useSaveSearchLocationMutation } from '../../../services/modules/ride'
import { decode } from '@googlemaps/polyline-codec'
import { calculateIntermediatePoints } from '../../../ultis/MathUtils'
import { modeRoute } from '../../../ultis/Array'
import { StopListType } from '../../../services/modules/enjoy'
import {
  getItemFromStorage,
  removeItemFromStorage,
  setItemToStorage,
} from '../../../ultis/LocalStorageUtils'
import { DESTINATIONS_KEY } from '../../../ultis/constantUtil'

type SelectRouteBoxProps = {
  t: Function
  userLocation: LatLng
  setShowSelectRoute: (value: boolean) => void
  setSelectRouteLine: (value: RouteLineOneMapType) => void
  tokenOneMap: string
  onPressItem: (
    value: number[][],
    type: 'origin' | 'destination' | 'both',
    selectItem: RouteLineOneMapType
  ) => void
  itemFeaturedShop: StopListType
  handleOpenAndCloseBottomBar: (value: boolean) => void
}

export enum MobilityModeType {
  Walk = 'walk',
  Hike = 'hike',
  Run = 'run',
  Cycle = 'cycle',
  FoldableBike = 'foldable_bike',
  MountainBike = 'mountain_bike',
  GravelBike = 'gravel_bike',
  TimeTrialBike = 'time_trial_bike',
  FixieBike = 'fixie_bike',
  BMXBike = 'bmx_bike',
  CargoBike = 'cargo_bike',
  RecumbentBike = 'recumbent_bike',
  TandemBike = 'tandem_bike',
  Unicycle = 'unicycle',
  PennyFarthing = 'penny_farthing',
  Skateboard = 'skateboard',
  InlineSkating = 'inline_skating',
  KickScooter = 'kick_scooter',
  PMD = 'pmd',
  ElectricBike = 'electric_bike',
  PMA = 'pma',
  MotorisedWheelChair = 'motorised_wheelchair',
  TrainBus = 'train_bus',
}

export const SelectRouteBox = ({
  t,
  setShowSelectRoute,
  onPressItem,
  tokenOneMap,
  userLocation,
  itemFeaturedShop,
  handleOpenAndCloseBottomBar,
}: SelectRouteBoxProps) => {
  const [data, setData] = useState<any[]>([])
  const [openSearch, setOpenSearch] = useState<boolean>(false)
  const [originVal, setOriginVal] = useState<string>('Current Location')
  const [destinationVal, setDestinationVal] = useState<string>(
    itemFeaturedShop?.address || ''
  )
  const [resultSearchList, setResultSearchList] = useState<SearchOneMapType[]>(
    []
  )
  const [selectMobilityMode, setSelectMobilityMode] =
    useState<MobilityModeType>(MobilityModeType.Cycle)
  const [routeLineBox, setRouteLineBox] = useState<
    RouteLineOneMapType[] | null
  >(null)
  const defineResult = useRef<string>('')
  const originResult = useRef<Partial<SearchOneMapType> | null>(null)
  const destinationResult = useRef<SearchOneMapType | null>(
    itemFeaturedShop
      ? {
          SEARCHVAL: itemFeaturedShop?.address as string,
          ADDRESS: itemFeaturedShop?.address as string,
          BLK_NO: itemFeaturedShop?.id as string,
          BUILDING: itemFeaturedShop?.address as string,
          LATITUDE: String(itemFeaturedShop?.location?.[1]),
          LONGITUDE: String(itemFeaturedShop?.location?.[0]),
          ROAD_NAME: itemFeaturedShop?.address as string,
          POSTAL: itemFeaturedShop?.address as string,
          X: itemFeaturedShop?.address as string,
          Y: itemFeaturedShop?.address as string,
        }
      : null
  )
  const [saveSearchLocation] = useSaveSearchLocationMutation()

  const fetchDestinationsFromLocalStorage = async () => {
    const existingDestinations = await getItemFromStorage<SearchOneMapType[]>(
      DESTINATIONS_KEY
    )
    setData(existingDestinations || [])
  }

  const saveDestinationToLocalStorage = async (
    destination: SearchOneMapType
  ) => {
    const existingDestinations = await getItemFromStorage<SearchOneMapType[]>(
      DESTINATIONS_KEY
    )
    const destinationsArray = existingDestinations
      ? [...existingDestinations, destination]
      : [destination]
    await setItemToStorage(DESTINATIONS_KEY, destinationsArray)
    setData(destinationsArray)
  }

  // const deleteDestinationFromLocalStorage = async (address: string) => {
  //   const existingDestinations = await getItemFromStorage<SearchOneMapType[]>(
  //     DESTINATIONS_KEY
  //   )
  //   const destinationsArray = existingDestinations?.filter(
  //     (destination: SearchOneMapType) => destination.ADDRESS !== address
  //   )
  //   await setItemToStorage(DESTINATIONS_KEY, destinationsArray || [])
  //   setData(destinationsArray || [])
  // }

  const clearAllDestinationsFromLocalStorage = async () => {
    await removeItemFromStorage(DESTINATIONS_KEY)
    setData([])
  }

  const handleSelectDestination = (destination: SearchOneMapType) => {
    destinationResult.current = destination
    setDestinationVal(destination.ADDRESS)
    defineResult.current = ''
    saveDestinationToLocalStorage(destination)
  }

  useEffect(() => {
    fetchDestinationsFromLocalStorage()
  }, [])

  useEffect(() => {
    const timeOut = setTimeout(() => {
      if (
        Boolean(originVal) &&
        originVal !== 'Current Location' &&
        !Boolean(originResult.current)
      ) {
        defineResult.current = 'origin'
        handleSearchOneMap(originVal)
      }
    }, 300)

    return () => {
      clearTimeout(timeOut)
    }
  }, [originVal])

  useEffect(() => {
    const timeOut = setTimeout(() => {
      if (
        Boolean(destinationVal) &&
        destinationVal !== 'Current Location' &&
        !Boolean(destinationResult.current)
      ) {
        defineResult.current = 'destination'
        handleSearchOneMap(destinationVal)
      }
    }, 300)

    return () => {
      clearTimeout(timeOut)
    }
  }, [destinationVal])

  useEffect(() => {
    if (
      destinationVal &&
      originVal &&
      (originResult.current || destinationResult.current) &&
      !Boolean(defineResult.current)
    ) {
      if (originResult.current && destinationResult.current) {
        handleCreateRouteLine(
          [
            Number(originResult.current.LONGITUDE),
            Number(originResult.current.LATITUDE),
          ],
          [
            Number(destinationResult.current.LONGITUDE),
            Number(destinationResult.current.LATITUDE),
          ],
          selectMobilityMode
        )
      } else if (originResult.current) {
        handleCreateRouteLine(
          [
            Number(originResult.current.LONGITUDE),
            Number(originResult.current.LATITUDE),
          ],
          [userLocation?.longitude, userLocation?.latitude],
          selectMobilityMode
        )
      } else if (destinationResult.current) {
        handleCreateRouteLine(
          [userLocation?.longitude, userLocation?.latitude],
          [
            Number(destinationResult.current.LONGITUDE),
            Number(destinationResult.current.LATITUDE),
          ],
          selectMobilityMode
        )
      }
    }
  }, [destinationVal, originVal])

  const formatTextBold = (text: string) => {
    const boldRegex = /\*\*(.*?)\*\*/g
    const parts = text.split(boldRegex)
    return parts.map((part, index) => {
      if (index % 2 === 1) {
        return (
          <Text key={index} style={{ fontWeight: 'bold' }} size={19}>
            {part}
          </Text>
        )
      }
      return (
        <Text key={index} size={19}>
          {part}
        </Text>
      )
    })
  }

  const handleCreateRouteLine = async (
    coordStartPoint: number[],
    coordEndPoint: number[],
    type: MobilityModeType
  ) => {
    const origin = `${coordStartPoint?.[1]}%2C${coordStartPoint?.[0]}`
    const destination = `${coordEndPoint?.[1]}%2C${coordEndPoint?.[0]}`
    const headers = {
      Authorization: `Bearer ${tokenOneMap}`,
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
      resultRouteLine?.status !== 'error' &&
        setRouteLineBox([
          {
            routeGeometry: coordinates?.map((item) => ({
              latitude: item?.[0],
              longitude: item?.[1],
            })),
            routeInstruction: resultRouteLine?.route_instructions,
            routeSummary: resultRouteLine?.route_summary,
          },
        ])
    } catch {
      showToastError({
        title: t('toast.failed'),
        message: t('error.errorRouteLine'),
      })
    }
  }

  const handleSearchOneMap = async (searchVal: string) => {
    try {
      const searchOneMap = await fetch(
        `${ApiRoutes.SEARCH_ONEMAP}?searchVal=${searchVal}&returnGeom=Y&getAddrDetails=Y`
      )
      const resultSearch = await searchOneMap.json()
      Boolean(resultSearch?.found) &&
        saveSearchLocation({ keyword: searchVal, found: resultSearch?.found })
      Boolean(resultSearch?.results?.length) &&
        setResultSearchList(resultSearch?.results)
    } catch {
      showToastError({
        title: t('toast.failed'),
        message: t('error.errorFetchListLocation'),
      })
    }
  }

  return (
    <SafeAreaViewCustom styleView={styles.container}>
      {openSearch && (
        <Box>
          <VStack bgColor={Colors.bgGray} px="3" py="7" space="4">
            <TouchableOpacity
              style={{
                width: 50 * scaleW,
              }}
              onPress={() => {
                setShowSelectRoute(false)
                handleOpenAndCloseBottomBar(true)
              }}
            >
              <GoBack fill={Colors.blue} />
            </TouchableOpacity>
            <HStack alignItems="center" justifyContent="space-between">
              <VStack space="5">
                <LocationIcon fill={Colors.red1000} width={24} height={24} />
                <DestinationIcon width={24} height={24} />
              </VStack>
              <VStack>
                <Input
                  borderWidth={0}
                  bgColor="transparent"
                  placeholder={t('myRide.start')}
                  placeholderTextColor={Colors.grey800}
                  color={Colors.text}
                  fontSize={16}
                  fontFamily="Ubuntu-Medium"
                  w={325 * scaleW}
                  value={originVal}
                  onChangeText={setOriginVal}
                  rightElement={
                    <TouchableOpacity
                      onPress={() => {
                        defineResult.current = ''
                        originResult.current = null
                        setResultSearchList([])
                        setOriginVal('')
                      }}
                    >
                      <CloseIcon
                        style={{
                          color: Colors.grey200,
                          width: 14,
                          height: 14,
                        }}
                      />
                    </TouchableOpacity>
                  }
                />
                <Box w={325 * scaleW} h={0.5} bgColor={Colors.grey1000} />
                <Input
                  borderWidth={0}
                  bgColor="transparent"
                  placeholder={t('onemap.destination')}
                  placeholderTextColor={Colors.grey800}
                  color={Colors.text}
                  fontSize={16}
                  fontFamily="Ubuntu-Medium"
                  w={325 * scaleW}
                  value={destinationVal}
                  onChangeText={setDestinationVal}
                  rightElement={
                    <TouchableOpacity
                      onPress={() => {
                        defineResult.current = ''
                        destinationResult.current = null
                        setResultSearchList([])
                        setDestinationVal('')
                      }}
                    >
                      <CloseIcon
                        style={{
                          color: Colors.grey200,
                          width: 14,
                          height: 14,
                        }}
                      />
                    </TouchableOpacity>
                  }
                />
              </VStack>
              <TouchableOpacity
                onPress={() => {
                  Keyboard.dismiss()
                  setDestinationVal(originVal)
                  setOriginVal(destinationVal)
                }}
              >
                <SwitchRouteIcon />
              </TouchableOpacity>
            </HStack>
            <HStack
              alignItems="center"
              position="absolute"
              bottom={-20}
              bgColor={Colors.bgGray}
              borderRadius={20}
              shadow={3}
              right={5}
              py="2"
              px="4"
              space="4"
            >
              {modeRoute?.map((item, index) => (
                <TouchableOpacity
                  disabled={selectMobilityMode === item?.id}
                  key={index}
                  style={
                    selectMobilityMode === item?.id ? styles.selectMode : {}
                  }
                  onPress={() => {
                    setSelectMobilityMode(item?.id as MobilityModeType)
                    if (originResult.current && destinationResult.current) {
                      handleCreateRouteLine(
                        [
                          Number(originResult.current.LONGITUDE),
                          Number(originResult.current.LATITUDE),
                        ],
                        [
                          Number(destinationResult.current.LONGITUDE),
                          Number(destinationResult.current.LATITUDE),
                        ],
                        item?.id as MobilityModeType
                      )
                    } else if (originResult.current) {
                      handleCreateRouteLine(
                        [
                          Number(originResult.current.LONGITUDE),
                          Number(originResult.current.LATITUDE),
                        ],
                        [userLocation?.longitude, userLocation?.latitude],
                        item?.id as MobilityModeType
                      )
                    } else if (destinationResult.current) {
                      handleCreateRouteLine(
                        [userLocation?.longitude, userLocation?.latitude],
                        [
                          Number(destinationResult.current.LONGITUDE),
                          Number(destinationResult.current.LATITUDE),
                        ],
                        item?.id as MobilityModeType
                      )
                    }
                  }}
                >
                  <item.icon
                    fill={
                      selectMobilityMode === item?.id ? Colors.white : 'blue'
                    }
                  />
                </TouchableOpacity>
              ))}
            </HStack>
            {Boolean(defineResult.current) &&
              (!Boolean(originResult.current) ||
                !Boolean(destinationResult.current)) && (
                <ScrollView
                  style={{
                    position: 'absolute',
                    backgroundColor: 'white',
                    width: width_screen,
                    height: 240,
                    top:
                      Platform.OS === 'ios'
                        ? defineResult.current === 'destination'
                          ? 205
                          : 165
                        : defineResult.current === 'origin'
                        ? 120
                        : 160,
                  }}
                  shadow={3}
                  px="0"
                  onScroll={() => Keyboard.dismiss()}
                >
                  {resultSearchList?.map((item, index) => (
                    <TouchableOpacity
                      key={index}
                      onPress={() => {
                        if (defineResult.current === 'origin') {
                          originResult.current = item
                          setOriginVal(item?.ADDRESS)
                        } else if (defineResult.current === 'destination') {
                          destinationResult.current = item
                          setDestinationVal(item?.ADDRESS)
                          handleSelectDestination(item)
                        }
                        defineResult.current = ''
                      }}
                    >
                      <ItemSearchLocation
                        name={item?.SEARCHVAL}
                        full_address={item?.ADDRESS as string}
                        feature_type={'search'}
                        distance={1000000}
                        place_formatted={''}
                        search
                      />
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              )}
          </VStack>
          <ScrollView
            px="0"
            zIndex={-1}
            bgColor={Colors.white}
            h={height_screen - 240 * scaleH}
          >
            <VStack space="5" pt="8">
              {routeLineBox?.map((item, index) => (
                <ItemRoute
                  key={index}
                  t={t}
                  selectMobilityMode={selectMobilityMode}
                  data={item?.routeSummary}
                  borderBottom={index < routeLineBox?.length - 1}
                  onPressItem={() =>
                    onPressItem(
                      originResult?.current && destinationResult.current
                        ? [
                            [
                              Number(originResult.current.LONGITUDE),
                              Number(originResult.current.LATITUDE),
                            ],
                            [
                              Number(destinationResult.current.LONGITUDE),
                              Number(destinationResult.current.LATITUDE),
                            ],
                          ]
                        : originResult.current
                        ? [
                            [
                              Number(originResult.current.LONGITUDE),
                              Number(originResult.current.LATITUDE),
                            ],
                            [0, 0],
                          ]
                        : [
                            [0, 0],
                            [
                              Number(destinationResult?.current.LONGITUDE),
                              Number(destinationResult?.current.LATITUDE),
                            ],
                          ],
                      originResult?.current && destinationResult.current
                        ? 'both'
                        : originResult.current
                        ? 'origin'
                        : 'destination',
                      item
                    )
                  }
                />
              ))}
            </VStack>
          </ScrollView>
        </Box>
      )}

      <HStack px="2" py="5" justifyContent="space-between">
        <TouchableOpacity
          onPress={() => {
            setShowSelectRoute(false)
            handleOpenAndCloseBottomBar(true)
          }}
          style={{
            width: 50 * scaleW,
            height: 52 * scaleH,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <GoBack />
        </TouchableOpacity>
        <Box backgroundColor="white" shadow={3} borderRadius={20 * scaleH}>
          <TouchableOpacity
            onPress={() => {
              setOpenSearch(true)
            }}
            style={{
              borderColor: 'transparent',
              width: 350 * scaleW,
              height: 52 * scaleH,
              backgroundColor: 'transparent',
              justifyContent: 'center',
              paddingLeft: 15,
            }}
          >
            <Text color={Colors.textGray}>{t('shareJoy.searchPeople')}</Text>
          </TouchableOpacity>
        </Box>
      </HStack>
      <HStack>
        <ScrollView showsVerticalScrollIndicator>
          <View
            style={{ justifyContent: 'space-between', flexDirection: 'row' }}
          >
            <Text color={Colors.text} size={18} font="montserrat-bold">
              {t('onemap.hissoty')}
            </Text>
            <TouchableOpacity onPress={clearAllDestinationsFromLocalStorage}>
              <Text size={18} font="montserrat-bold" color={Colors.text}>
                {t('onemap.clear')}
              </Text>
            </TouchableOpacity>
          </View>
          <FlatList
            data={data.slice().reverse().slice(0, 9)}
            numColumns={3}
            style={{ marginTop: 10 * scaleH }}
            keyExtractor={(item, index) => index.toString()}
            showsHorizontalScrollIndicator={false}
            ListEmptyComponent={() => (
              <Text
                style={{
                  textAlign: 'center',
                  marginTop: 10,
                  fontSize: 14,
                  color: Colors.text,
                }}
              >
                {t('onemap.noSearchResult')}
              </Text>
            )}
            renderItem={({ item }) => (
              <View>
                <Text
                  center
                  numberOfLines={1}
                  style={{
                    margin: 3 * scaleW,
                    paddingVertical: 8 * scaleH,
                    paddingHorizontal: 5 * scaleW,
                    backgroundColor: '#F5F5F5',
                    borderRadius: 20,
                    borderWidth: 1,
                    borderColor: '#E0E0E0',
                    textAlign: 'center',
                    width: 125 * scaleW,
                    fontSize: 12,
                    color: Colors.text,
                  }}
                >
                  {item.ADDRESS}
                </Text>
                {
                  // delete destination from local storage
                  /* <TouchableOpacity
                  style={{
                    backgroundColor: '#B2B3B4',
                    padding: 6,
                    borderRadius: 100,
                    position: 'absolute',
                    top: -5,
                    right: -5,
                  }}
                  onPress={() =>
                    deleteDestinationFromLocalStorage(item.ADDRESS) 
                  } 
                >
                  <CloseIcon fill={Colors.red600} width={16} height={16} />
                </TouchableOpacity> */
                }
              </View>
            )}
          />

          <View style={{ marginTop: 20 * scaleH, marginBottom: 280 * scaleH }}>
            <Text color={Colors.text} size={30} font="montserrat-bold" center>
              {t('onemap.description')}
            </Text>
            <Text
              color={Colors.text}
              style={{ marginTop: 12 * scaleH }}
              lineHeight={32 * scaleH}
            >
              {formatTextBold(t('search.content'))}
            </Text>
          </View>
        </ScrollView>
      </HStack>
    </SafeAreaViewCustom>
  )
}

const styles = StyleSheet.create({
  selectMode: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: Colors.pink1000,
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    backgroundColor: Colors.bgGray,
    position: 'absolute',
    zIndex: 1000,
    width: width_screen,
    height: height_screen + 100,
  },
})
