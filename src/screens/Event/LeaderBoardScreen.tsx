import React, { useEffect, useRef, useState } from 'react'
import {
  ActivityIndicator,
  Image,
  ImageBackground,
  Platform,
  StyleSheet,
} from 'react-native'
import { useTranslation } from 'react-i18next'
import { Center, VStack, Box } from 'native-base'
import { PartialRoute, Route } from '@react-navigation/native'
import { ScrollView } from 'react-native-gesture-handler'
import {
  RootStackParamList,
  RootStackScreenProps,
} from '../../../@types/navigation'
import { Button, SafeAreaViewCustom, Text } from '../../components'
import { Colors } from '../../theme/Variables'
import { HeaderEvent } from './components/HeaderEvent'
import {
  height_screen,
  scaleH,
  scaleW,
  width_screen,
} from '../../ultis/Dimensions'
import { MedalIcon } from '../../theme/svgs'
import {
  CurrentUserOnLeaderBoardType,
  useLeaderBoardQuery,
} from '../../services/modules/event'
import { ItemLeaderBoard } from './components/ItemLeaderBoard'
import { LeaderBoardType } from '../../../@types/type'
import { HomeTab } from '../../ultis/Array'
import { requestPermission } from '../../ultis/PermissionUtils'
import { PERMISSIONS, openSettings } from 'react-native-permissions'
import { showToastError } from '../../ultis/toastUtil'
import { ModalPermissionLocation } from '../Tabs/components/ModalPermissionLocation'
import { checkDayStartEvent, timePost } from '../../ultis/DateUtils'

const LeaderBoardScreen = ({
  route,
  navigation,
}: RootStackScreenProps<'LeaderBoard'>) => {
  const { t } = useTranslation()
  const [myDetailInBoard, setMyDetailInBoard] =
    useState<CurrentUserOnLeaderBoardType>()
  const {
    data: dataLeaderBoard,
    isFetching,
    isSuccess,
  } = useLeaderBoardQuery({
    id: route?.params?.detailEvent?.id,
    limit: 10,
    offset: 1,
  })
  const [showModalPermissionLocation, setShowModalPermissionLocation] =
    useState<boolean>(false)
  const acceptPermission = useRef<boolean>(false)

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
    isSuccess && setMyDetailInBoard(dataLeaderBoard?.content?.current_user)
  }, [isFetching])

  return (
    <SafeAreaViewCustom styleView={{ backgroundColor: Colors.white }}>
      <HeaderEvent t={t} onPressBack={() => navigation.goBack()} />
      {isFetching ? (
        <Center flex={1}>
          <ActivityIndicator size="large" color={Colors.text} />
        </Center>
      ) : (
        <>
          <Center>
            <ImageBackground
              source={{
                uri: route?.params?.detailEvent?.image,
              }}
              style={{
                width: width_screen - 40,
                height: height_screen * 0.835,
              }}
              borderRadius={25 * scaleW}
              imageStyle={{ opacity: 0.6 }}
            >
              <VStack mt="1.5" px="5">
                <Text size={28} font="montserrat-bold" color={Colors.white}>
                  {t('leaderBoard.leaderBoard').toUpperCase()}
                </Text>
              </VStack>
              <Center pt="5">
                <Image
                  source={{
                    uri: dataLeaderBoard?.content?.data?.[0]?.users
                      ?.profile_image,
                  }}
                  style={{
                    width: 160,
                    height: 160,
                    borderWidth: 2,
                    borderColor: Colors.white,
                  }}
                  borderRadius={80}
                />
                <Center
                  position="absolute"
                  bottom="0"
                  w={160}
                  h={85}
                  borderBottomLeftRadius={90}
                  borderBottomRightRadius={90}
                  bgColor={'rgba(0,0,0,.29)'}
                  style={{ overflow: 'hidden' }}
                >
                  <Text size={22} font="montserrat-bold" color={Colors.white}>
                    {dataLeaderBoard?.content?.data?.[0]?.name}
                  </Text>
                  <Text
                    font="montserrat-bold"
                    color={Colors.white}
                    marginBottom={15}
                  >
                    {t('leaderBoard.joyPoint', {
                      point: dataLeaderBoard?.content?.data?.[0]?.joy_point,
                    })}
                  </Text>
                </Center>
                <MedalIcon
                  style={{ position: 'absolute', right: 70, top: 0 }}
                />
              </Center>
              <ScrollView
                contentContainerStyle={{
                  flexGrow: 1,
                }}
                style={{
                  maxHeight: height_screen * (myDetailInBoard ? 0.345 : 0.43),
                  marginTop: 10 * scaleH,
                }}
                showsVerticalScrollIndicator={false}
              >
                <VStack space="1" px="1">
                  {dataLeaderBoard?.content?.data
                    ?.slice(1)
                    ?.map((item, index) => (
                      <ItemLeaderBoard
                        key={index}
                        t={t}
                        data={item}
                        userId={myDetailInBoard?.user_id}
                      />
                    ))}
                </VStack>
              </ScrollView>
              {Boolean(Number(dataLeaderBoard?.content?.data?.length) > 5) && (
                <Text
                  size={18}
                  font="montserrat-medium"
                  color={Colors.text}
                  center
                  marginTop={5}
                >
                  {t('leaderBoard.scrollDownToViewMore')}
                </Text>
              )}
              {myDetailInBoard && (
                <Box px="1">
                  <ItemLeaderBoard
                    t={t}
                    data={myDetailInBoard as LeaderBoardType}
                  />
                </Box>
              )}
            </ImageBackground>
          </Center>
          {myDetailInBoard &&
            !checkDayStartEvent(
              new Date(route?.params?.detailEvent?.start_time),
              new Date()
            ) && (
              <Center
                position="absolute"
                bottom={30 * scaleH}
                px="10"
                width={width_screen}
                bgColor="transparent"
              >
                <Button
                  title={t('button.timeToRideEnjoy')}
                  colorTitle={Colors.white}
                  customContainer={styles.buttonStyle}
                  isPressOne
                  onPress={async () => {
                    await checkPermission()
                    if (acceptPermission?.current) {
                      const newRoutes = navigation
                        ?.getState()
                        ?.routes?.map((item) =>
                          item?.name === 'Tab'
                            ? {
                                key: item?.key,
                                name: item?.name,
                                params: { selectTabHome: HomeTab[1].title },
                              }
                            : item
                        )
                      navigation.reset({
                        index: 0,
                        routes: [
                          ...newRoutes.filter(
                            (item) =>
                              item?.name === 'Tab' ||
                              item?.name === 'LeaderBoard'
                          ),
                          {
                            name: 'CollectPoint',
                            params: {
                              detailEvent: route?.params?.detailEvent,
                              leaderBoardId: myDetailInBoard?.id,
                              joyPoint: myDetailInBoard?.joy_point,
                              pointCollected: myDetailInBoard?.point_collected,
                              pointNotCollected:
                                myDetailInBoard?.point_not_collected,
                            },
                          },
                        ] as PartialRoute<
                          Route<keyof RootStackParamList, object | undefined>
                        >[],
                      })
                    }
                  }}
                />
              </Center>
            )}
        </>
      )}
      <ModalPermissionLocation
        t={t}
        open={showModalPermissionLocation}
        onClose={() => setShowModalPermissionLocation(false)}
        onAccept={() => {
          openSettings()
          setShowModalPermissionLocation(false)
        }}
      />
    </SafeAreaViewCustom>
  )
}

export default LeaderBoardScreen

const styles = StyleSheet.create({
  buttonStyle: {
    backgroundColor: Colors.pink1000,
    borderRadius: 25 * scaleW,
    height: 60 * scaleH,
    shadowColor: Colors.text,
    elevation: 10,
    shadowOffset: { width: -2, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
  },
})
