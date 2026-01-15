import React, { memo, useEffect, useRef, useState } from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { useTranslation } from 'react-i18next'
import { Platform, TouchableOpacity } from 'react-native'
import { Box, Center, HStack, Image, View } from 'native-base'
import messaging from '@react-native-firebase/messaging'
import notifee, { EventType } from '@notifee/react-native'
import * as Animatable from 'react-native-animatable'
import { useDispatch, useSelector } from 'react-redux'
import {
  RootStackParamList,
  RootStackScreenProps,
} from '../../..//@types/navigation'
import HomeScreen from '../Home/HomeScreen'
import OneMapRideScreen from '../OneMap/OneMapRideScreen'
import EnjoyScreen from '../Enjoy/EnjoyScreen'
import { ProfileScreen } from '../Profile/Profile'
import { Colors } from '../../theme/Variables'
import {
  handleCheckOfOldDevice,
  height_screen,
  scaleH,
  scaleW,
  width_screen,
} from '../../ultis/Dimensions'
import { Tab, HomeTab } from '../../ultis/Array'
import { Sos, cancelSos } from '../../ultis/constantUtil'
import { Text } from '../../components'
import { storeUserNeedHelp } from '../../store/account'
import { requestPermission } from '../../ultis/PermissionUtils'
import { PERMISSIONS, openSettings } from 'react-native-permissions'
import { showToastError } from '../../ultis/toastUtil'
import { ModalPermissionLocation } from './components/ModalPermissionLocation'
import { accountSelector } from '../../store/selector/AccountSelector'
import { ModalLoginRequired } from '../Profile/components/ModalLoginRequired'
import { ApiRoutes } from '../../services/config'
import { storeAedLocation } from '../../store/service'
import { serviceSelector } from '../../store/selector/ServiceSelector'
import { useUpdateLastLoginMutation } from '../../services/modules/users'
import { StackNavigationProp } from '@react-navigation/stack'
import { useAdQuery } from '../../services/modules/discover'
import { socket } from '../../services/socket'
import { storeNetInfo } from '../../store/network'
import NetInfo from '@react-native-community/netinfo'
import CloseIcon from '../../theme/svgs/Close'

const BottomTab = createBottomTabNavigator()

export type LabelBottomTabProps = {
  label: string
  color: string
  font: string
}

export enum NameTabScreen {
  Home = 1,
  Ride = 2,
  Enjoy = 3,
  Profile = 4,
}

type TabBarRenderProps = {
  bottomRef: React.MutableRefObject<undefined>
  selectBottomTab: number
  login: boolean
  checkPermission: () => void
  setSelectBottomTab: (value: number) => void
  acceptPermission: React.MutableRefObject<boolean>
  navigation: StackNavigationProp<RootStackParamList, 'Tab', undefined>
  setModalLogin: (value: boolean) => void
  t: Function
}

const LabelBottomTab = ({ label, color, font }: LabelBottomTabProps) => (
  <Text
    color={color}
    font={
      font as
        | 'bold'
        | 'normal'
        | 'medium'
        | 'montserrat-medium'
        | 'montserrat-bold'
        | 'argon-medium'
        | undefined
    }
  >
    {label}
  </Text>
)

const TabBarRender = memo(
  ({
    bottomRef,
    selectBottomTab,
    login,
    checkPermission,
    setSelectBottomTab,
    acceptPermission,
    navigation,
    setModalLogin,
    t,
  }: TabBarRenderProps) => {
    return (
      <Animatable.View
        ref={bottomRef as any}
        duration={200}
        style={{
          width: width_screen,
          height: Platform.OS === 'android' ? 70 * scaleH : 80 * scaleH,
          position: 'absolute',
          paddingHorizontal: 10,
          paddingBottom:
            Platform.OS === 'ios' && !handleCheckOfOldDevice() ? 12 : 0,
          backgroundColor: Colors.white,
          borderTopWidth: 0,
          bottom: 0,
          shadowColor: 'rgba(0,0,0,.5)',
          elevation: 5,
          justifyContent: 'center',
          // borderTopRightRadius: 15,
          // borderTopLeftRadius: 15,
        }}
      >
        <HStack
          justifyContent="space-between"
          px="5"
          pt="1"
          alignItems="center"
        >
          {Tab?.map((item) => (
            <TouchableOpacity
              key={item?.id}
              disabled={item?.id === selectBottomTab}
              onPress={async () => {
                if (item?.id === NameTabScreen.Ride) {
                  if (login) {
                    await checkPermission()
                    if (acceptPermission?.current) {
                      navigation.navigate(
                        item?.navigation as any,
                        {
                          Home: { scrollViewRef: bottomRef },
                          OneMapRide: { scrollViewRef: bottomRef },
                          Enjoy: undefined,
                          Profile: undefined,
                        }[item?.navigation]
                      )
                      setSelectBottomTab(item?.id)
                    }
                  } else {
                    setModalLogin(true)
                  }
                } else {
                  navigation.navigate(
                    item?.navigation as any,
                    {
                      Home: { scrollViewRef: bottomRef },
                      OneMapRide: { scrollViewRef: bottomRef },
                      Enjoy: undefined,
                      Profile: undefined,
                    }[item?.navigation]
                  )
                  setSelectBottomTab(item?.id)
                }
              }}
            >
              <Center style={{ gap: 2 }}>
                <View
                  style={{
                    borderRadius: 10,
                    paddingHorizontal: 15,
                    paddingVertical: 3,
                  }}
                >
                  {item?.id === selectBottomTab ? (
                    <item.iconSelected />
                  ) : (
                    <item.icon />
                  )}
                </View>
                <LabelBottomTab
                  font={item?.id === selectBottomTab ? 'bold' : ''}
                  color={Colors.text}
                  label={t(item?.label as any) as string}
                />
              </Center>
            </TouchableOpacity>
          ))}
        </HStack>
      </Animatable.View>
    )
  }
)

const TabScreen = ({ navigation, route }: RootStackScreenProps<'Tab'>) => {
  const { t } = useTranslation()
  const { data: dataAd, isFetching: isFetchingAd, isError } = useAdQuery()
  const [selectBottomTab, setSelectBottomTab] = useState<number>(1)
  const bottomRef = useRef()
  const dispatch = useDispatch()
  const [showModalPermissionLocation, setShowModalPermissionLocation] =
    useState<boolean>(false)
  const [showAd, setShowAd] = useState<boolean>(false)

  const acceptPermission = useRef<boolean>(false)
  const account = useSelector(accountSelector)
  const service = useSelector(serviceSelector)
  const [openModalLogin, setModalLogin] = useState<boolean>(false)
  const [updateStateLogin] = useUpdateLastLoginMutation()

  const checkPermission = async () => {
    await requestPermission({
      permissionType:
        Platform.OS === 'ios'
          ? PERMISSIONS.IOS.LOCATION_WHEN_IN_USE
          : PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION,
      handleGranted: () => {
        acceptPermission.current = true
      },
      handleUnavailable: () => {
        showToastError({
          title: t('toast.failed'),
          message: t('ride.locationUnvailable'),
        })
      },
      handleDenied: () => {
        setShowModalPermissionLocation(true)
      },
    })
  }

  useEffect(() => {
    const unsubscribe = messaging().onMessage(async (remoteMessage) => {
      //message foreground
      dispatch(
        storeUserNeedHelp({
          userNeedHelp:
            remoteMessage?.data?.title === Sos
              ? true
              : remoteMessage?.data?.title === cancelSos && false,
        })
      )
      const channelId = await notifee.createChannel({
        id: 'sound',
        name: 'Default Channel',
      })
      let notifeeConfig
      if (Platform.OS === 'ios') {
        notifeeConfig = { ...remoteMessage.notification }
      } else {
        notifeeConfig = {
          ...remoteMessage.notification,
          android: {
            channelId,
          },
        }
      }
      await notifee.displayNotification(notifeeConfig)
    })
    return unsubscribe
  }, [])

  notifee.onForegroundEvent(async (event) => {
    if (event?.type === EventType.PRESS) {
      navigation.navigate('NotificationList')
    }
  })

  useEffect(() => {
    messaging().onNotificationOpenedApp((remoteMessage) => {
      //message background
      dispatch(
        storeUserNeedHelp({
          userNeedHelp:
            remoteMessage?.data?.title === Sos
              ? true
              : remoteMessage?.data?.title === cancelSos && false,
        })
      )
      navigation.navigate('NotificationList')
    })
    messaging()
      .getInitialNotification()
      .then((remoteMessage) => {
        if (remoteMessage) {
          //message quit app
          dispatch(
            storeUserNeedHelp({
              userNeedHelp:
                remoteMessage?.data?.title === Sos
                  ? true
                  : remoteMessage?.data?.title === cancelSos && false,
            })
          )
          navigation.navigate('NotificationList')
        }
      })
  }, [])

  useEffect(() => {
    if (
      !isFetchingAd &&
      dataAd?.content?.is_active &&
      dataAd?.content?.banner_image
    ) {
      setShowAd(true)
    }
  }, [dataAd])

  useEffect(() => {
    !Boolean(service?.data?.length) && handleGetAedLocationList()
    updateStateLogin()
    const unscribe = NetInfo.addEventListener((state) => {
      dispatch(storeNetInfo(state))
      state?.isInternetReachable ? socket.connect() : socket.disconnect()
    })

    return () => {
      unscribe()
      socket.disconnect()
    }
  }, [])

  const handleGetAedLocationList = async () => {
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
      const tokenOneMap = await authenticationOneMap.json()
      const requestAedLocation = await fetch(ApiRoutes.AED_LOCATIONS, {
        headers: {
          Authorization: `Bearer ${tokenOneMap?.access_token}`,
        },
      })
      const aedLocation = await requestAedLocation.json()
      dispatch(storeAedLocation({ data: aedLocation?.SrchResults?.slice(1) }))
    } catch {
      showToastError({
        title: t('toast.failed'),
        message: t('error.errorAedLocation'),
      })
    }
  }

  return (
    <>
      <BottomTab.Navigator
        initialRouteName="Home"
        tabBar={() => (
          <TabBarRender
            bottomRef={bottomRef}
            acceptPermission={acceptPermission}
            checkPermission={checkPermission}
            login={account?.loggedIn}
            navigation={navigation}
            selectBottomTab={selectBottomTab}
            setModalLogin={setModalLogin}
            setSelectBottomTab={setSelectBottomTab}
            t={t}
          />
        )}
        screenOptions={() => ({
          tabBarHideOnKeyboard: true,
          headerShown: false,
        })}
      >
        <BottomTab.Screen
          name={'Home'}
          component={HomeScreen as any}
          initialParams={{
            scrollViewRef: bottomRef,
            selectTab: route?.params?.selectTabHome || HomeTab[0].title,
            setSelectBottomTab,
          }}
        />
        <BottomTab.Screen
          name={'OneMapRide'}
          component={OneMapRideScreen as any}
          initialParams={{ scrollViewRef: bottomRef }}
        />
        <BottomTab.Screen
          name={'Enjoy'}
          component={EnjoyScreen as any}
          initialParams={{ scrollViewRef: bottomRef, setSelectBottomTab }}
        />
        <BottomTab.Screen name={'Profile'} component={ProfileScreen as any} />
      </BottomTab.Navigator>
      <ModalPermissionLocation
        t={t}
        open={showModalPermissionLocation}
        onClose={() => setShowModalPermissionLocation(false)}
        onAccept={() => {
          openSettings()
          setShowModalPermissionLocation(false)
        }}
      />
      <ModalLoginRequired
        t={t}
        open={openModalLogin}
        onClose={() => setModalLogin(false)}
        onOk={() => {
          setModalLogin(false)
          navigation.navigate('SignIn')
        }}
      />
      {showAd && (
        <Center
          position="absolute"
          width={width_screen}
          height="full"
          bgColor={'rgba(0,0,0,.3)'}
          zIndex={200}
          bottom="0"
          paddingX={3}
        >
          <Box backgroundColor={Colors.white} padding={2}>
            <Image
              source={{ uri: dataAd?.content?.banner_image }}
              height={width_screen}
              width={width_screen}
              resizeMode="cover"
            />
            <TouchableOpacity
              style={{
                backgroundColor: Colors.black,
                borderRadius: 100,
                position: 'absolute',
                top: -15 * scaleH,
                right: -10 * scaleH,
              }}
              onPress={() => setShowAd(false)}
            >
              <CloseIcon fill={Colors.white} />
            </TouchableOpacity>
            <Text
              color={Colors.text}
              size={18}
              font="montserrat-medium"
              marginVertical={8 * scaleH}
              style={{ textAlign: 'justify' }}
            >
              {dataAd?.content?.banner_title}
            </Text>
          </Box>
        </Center>
      )}
    </>
  )
}

export default TabScreen
