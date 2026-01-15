import React, { useEffect, useRef, useState } from 'react'
import {
  ActivityIndicator,
  ImageBackground,
  Platform,
  StyleSheet,
  TouchableOpacity,
} from 'react-native'
import { useTheme } from '../../hooks'
import { RootStackScreenProps } from '../../../@types/navigation'
import { Box, Center, HStack, ScrollView, VStack, View } from 'native-base'
import { useTranslation } from 'react-i18next'
import { SafeAreaViewCustom, Text } from '../../components'
import Carousel from 'react-native-snap-carousel'
import {
  height_screen,
  scaleH,
  scaleW,
  width_screen,
} from '../../ultis/Dimensions'
import { Colors } from '../../theme/Variables'
import { requestPermission } from '../../ultis/PermissionUtils'
import { PERMISSIONS, openSettings } from 'react-native-permissions'
import { useDispatch, useSelector } from 'react-redux'
import { accountSelector } from '../../store/selector/AccountSelector'
import messaging from '@react-native-firebase/messaging'
import { ModalPermissionLocation } from '../Tabs/components/ModalPermissionLocation'
import { PlusIcon } from '../../theme/svgs'
import { ModalPermissionNotification } from './components/ModalPermissionNotification'
import { useSubmitFavouriteSportMutation } from '../../services/modules/auth'
import { storeVisit } from '../../store/account'

export interface CarouselProps {
  title: string
  content?: string
  backgroundImage: string
}

enum Slider {
  Welcome,
  LocationPermission,
  FavoriteSports,
  NotificationPermission,
}

const listFavoriteSports = [
  { id: 0, value: 'Walk/Run/Cycle Events', checked: false },
  { id: 1, value: 'Sale & Discounts', checked: false },
  { id: 2, value: 'Cafes & Bars', checked: false },
  { id: 3, value: 'Great Food', checked: false },
  { id: 4, value: 'Overseas Travel', checked: false },
  { id: 5, value: 'Live Events', checked: false },
  { id: 6, value: 'Community Service', checked: false },
  { id: 7, value: 'Staycations', checked: false },
]

const WelcomeScreen = ({ navigation }: RootStackScreenProps<'Wellcome'>) => {
  const { Layout, Images } = useTheme()
  const { t } = useTranslation()
  const carouselRef = useRef<Carousel<CarouselProps>>(null)
  const [showModalPermissionLocation, setShowModalPermissionLocation] =
    useState<boolean>(false)
  const [showModalPermissionNotification, setShowModalPermissionNotification] =
    useState<boolean>(false)
  const [listSports, setListSports] =
    useState<{ id: number; value: string; checked: boolean }[]>(
      listFavoriteSports
    )

  const [submitSport, submitSportResult] = useSubmitFavouriteSportMutation()
  const dispatch = useDispatch()

  const account = useSelector(accountSelector)

  const CarouselData: Array<CarouselProps> = [
    {
      title: 'intro.titleSlide1',
      content: 'intro.descriptionSlide1',
      backgroundImage: Images.background.background_welcome4,
    },
    {
      title: 'intro.titleSlide2',
      content: 'intro.descriptionSlide2',
      backgroundImage: Images.background.background_welcome3,
    },
    {
      title: 'intro.titleSlide3',
      content: 'intro.descriptionSlide3',
      backgroundImage: Images.background.background_welcome2,
    },
    {
      title: 'intro.titleSlide4',
      content: 'intro.descriptionSlide4',
      backgroundImage: Images.background.background_welcome1,
    },
  ]

  const requestLocationPermission = async () => {
    await requestPermission({
      permissionType:
        Platform.OS === 'ios'
          ? PERMISSIONS.IOS.LOCATION_WHEN_IN_USE
          : PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION,
      handleGranted: () => {
        carouselRef?.current?.snapToNext()
      },
      handleUnavailable: () => {
        carouselRef?.current?.snapToNext()
      },
      handleDenied: () => {
        setShowModalPermissionLocation(true)
      },
    })
  }

  const requestNotificationPermission = async () => {
    if (Platform.OS === 'ios') {
      await messaging().requestPermission()
      navigation.replace('Tab')
    } else {
      requestPermission({
        permissionType: PERMISSIONS.ANDROID.POST_NOTIFICATIONS,
        handleGranted: () => navigation.replace('Tab'),
        handleDenied: () => navigation.replace('Tab'),
        handleUnavailable: () => navigation.replace('Tab'),
        handleError: () => navigation.replace('Tab'),
      })
    }
  }

  useEffect(() => {
    if (!submitSportResult?.isLoading && submitSportResult?.isSuccess) {
      carouselRef?.current?.snapToNext()
    }
    if (!submitSportResult?.isLoading && submitSportResult?.isError) {
      carouselRef?.current?.snapToNext()
    }
  }, [submitSportResult?.isLoading])

  const renderListFavorites = () => (
    <ScrollView showsVerticalScrollIndicator={false} my="4">
      <VStack space="4">
        {listSports?.map((item, index) => (
          <TouchableOpacity
            key={index}
            onPress={() => {
              setListSports(
                listSports?.map((listSportsItem) =>
                  listSportsItem?.id === item?.id
                    ? { ...listSportsItem, checked: !listSportsItem?.checked }
                    : listSportsItem
                )
              )
            }}
          >
            <HStack
              backgroundColor={item?.checked ? Colors.yellow1000 : Colors.white}
              space="4"
              key={index}
              justifyContent="space-between"
              p="4"
              opacity={0.9}
              borderRadius="sm"
            >
              <Text color={Colors.text}>{item?.value}</Text>
              <HStack space="4">
                <Box
                  width="1px"
                  backgroundColor={item?.checked ? Colors.black : Colors.border}
                  opacity={item?.checked ? 0.9 : 1}
                />
                <View
                  style={{
                    backgroundColor: Colors.black,
                    padding: 4 * scaleH,
                    borderRadius: 100,
                  }}
                >
                  <PlusIcon
                    width={16 * scaleH}
                    height={16 * scaleH}
                    fill={item?.checked ? Colors.yellow1000 : Colors.white}
                    opacity={item?.checked ? 0.9 : 1}
                  />
                </View>
              </HStack>
            </HStack>
          </TouchableOpacity>
        ))}
      </VStack>
    </ScrollView>
  )

  const renderItem = (item: CarouselProps, index: number) => (
    <ImageBackground
      source={item?.backgroundImage}
      style={[
        Layout.fill,
        {
          alignItems: 'center',
          width: width_screen,
          height: height_screen + 40 * scaleH,
        },
      ]}
    >
      {submitSportResult?.isLoading && (
        <Center
          position="absolute"
          zIndex={100}
          top={height_screen / 2}
          backgroundColor="#b1b1b1"
          width={100}
          height={100}
          borderRadius={20}
        >
          <ActivityIndicator size={'large'} color={Colors.white} />
        </Center>
      )}
      <SafeAreaViewCustom>
        <View style={styles.container}>
          <Box px="8">
            <Text
              color={Colors.white}
              font="montserrat-bold"
              size={32}
              marginBottom={12 * scaleH}
              center
            >
              {index === Slider.Welcome
                ? t(item?.title, { username: account?.username })
                : t(item?.title)}
            </Text>
            <Text
              color={Colors.white}
              size={16}
              font="montserrat-medium"
              center
            >
              {t(item?.content)}
            </Text>
          </Box>
          {index === Slider.FavoriteSports && renderListFavorites()}
          <Center marginTop="auto" marginBottom="10">
            <TouchableOpacity
              style={{
                ...styles.buttonRidenjoy,
                backgroundColor:
                  listSports?.filter((item) => item?.checked)?.length === 0 &&
                  index == Slider.FavoriteSports
                    ? Colors.grey1000
                    : Colors.white,
              }}
              onPress={async () => {
                if (index === Slider.LocationPermission) {
                  await requestLocationPermission()
                } else if (index === Slider.NotificationPermission) {
                  await requestNotificationPermission()
                  dispatch(storeVisit())
                } else if (index === Slider.FavoriteSports) {
                  submitSport({
                    favorite_sports: listSports
                      ?.filter((item) => item?.checked)
                      ?.map((item) => item?.value),
                  })
                } else {
                  carouselRef?.current?.snapToNext()
                }
              }}
              disabled={
                (submitSportResult?.isLoading ||
                  listSports?.filter((item) => item?.checked)?.length === 0) &&
                index == Slider.FavoriteSports
              }
            >
              <Text color={Colors.text} size={20} font="montserrat-bold">
                {index === Slider.Welcome
                  ? t('intro.lets_ridenjoy')
                  : index === Slider.FavoriteSports
                  ? t('intro.done')
                  : t('intro.continue')}
              </Text>
            </TouchableOpacity>
          </Center>
        </View>
      </SafeAreaViewCustom>
    </ImageBackground>
  )

  return (
    <>
      <Carousel
        ref={(ref) => (carouselRef.current = ref)}
        data={CarouselData}
        renderItem={({ item, index }) => renderItem(item, index)}
        sliderWidth={width_screen}
        itemWidth={width_screen}
        sliderHeight={height_screen}
        itemHeight={height_screen}
        scrollEnabled={false}
      />
      <ModalPermissionLocation
        t={t}
        open={showModalPermissionLocation}
        onClose={() => setShowModalPermissionLocation(false)}
        onAccept={() => {
          openSettings()
          setShowModalPermissionLocation(false)
        }}
      />
      <ModalPermissionNotification
        t={t}
        open={showModalPermissionNotification}
        onClose={() => setShowModalPermissionNotification(false)}
        onAccept={() => {
          openSettings()
          setShowModalPermissionNotification(false)
        }}
      />
    </>
  )
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 20 * scaleH,
    marginTop: 50 * scaleH,
    flex: 1,
    alignItems: 'center',
  },

  introText: {
    color: '#fff',
    fontSize: 16,
  },
  buttonRidenjoy: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    paddingHorizontal: 20 * scaleW,
    borderRadius: 8 * scaleH,
    padding: 8 * scaleH,
    backgroundColor: Colors.white,
  },
})

export default WelcomeScreen
