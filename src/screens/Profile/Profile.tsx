import { useEffect, useState } from 'react'
import { Box, Center, HStack, ScrollView, VStack, View } from 'native-base'
import {
  ActivityIndicator,
  Dimensions,
  FlatList,
  Image,
  Modal,
  Platform,
  TouchableOpacity,
} from 'react-native'
import { useTranslation } from 'react-i18next'
import { useDispatch, useSelector } from 'react-redux'
import { ProgressBar } from 'react-native-paper'
import { Text } from '../../components'
import { useTheme } from '../../hooks'
import { Colors } from '../../theme/Variables'
import {
  NotificationProfile,
  ProfileMyRideIcon,
  MyProfileJcoins,
  ProfileMyRewards,
  ProfileRedemption,
  Next,
  SettingIcon,
} from '../../theme/svgs'
import { RootStackScreenProps } from '../../../@types/navigation'
import { accountSelector } from '../../store/selector/AccountSelector'
import { removeAccessTokenKey } from '../../ultis/LocalStorageUtils'
import {
  height_screen,
  scaleH,
  scaleW,
  width_screen,
} from '../../ultis/Dimensions'
import messaging from '@react-native-firebase/messaging'
import { logout } from '../../store/account'
import { ModalLoginRequired } from './components/ModalLoginRequired'
import { ProfileMyPost } from '../../theme/svgs/ProfileMyPost'
import { useBannerHomeQuery } from '../../services/modules/discover'
import { ModalDeleteAccount } from './components/ModalDeleteAccount'
import { useDeleteAccountMutation } from '../../services/modules/auth'
import { showToastError, showToastInfo } from '../../ultis/toastUtil'
import { Role } from '../../ultis/constantUtil'
import { clearCart } from '../../store/cart'
import axios from 'axios'
import { ApiRoutes } from '../../services/config'

interface ProfileOptionProps {
  title: string
  content?: string
  icon?: React.JSX.Element
}

export const ProfileScreen = ({
  navigation,
}: RootStackScreenProps<'Profile'>) => {
  const { Layout } = useTheme()
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const account = useSelector(accountSelector)
  const [modalLogout, setModalLogout] = useState<boolean>(false)
  const [openModalLogin, setModalLogin] = useState<boolean>(false)
  const [openModalDeleteAccount, setOpenModalDeleteAccount] =
    useState<boolean>(false)
  const { data: dataBannerHome, isFetching } = useBannerHomeQuery()
  const [deleteAccount, deleteAccountResult] = useDeleteAccountMutation()

  const ProfileListOption: Array<ProfileOptionProps> = [
    {
      title: 'profile.notification',
      icon: <NotificationProfile />,
    },
    {
      title: 'profile.myTrips',
      icon: <ProfileMyRideIcon />,
    },
    {
      title: 'profile.myPost',
      icon: <ProfileMyPost />,
    },
    // {
    //   title: 'profile.myAddresses',
    //   icon: <ProfileMyAddress />,
    // },
    {
      title: 'profile.myPurchases',
      icon: <MyProfileJcoins />,
    },
    {
      title: 'profile.myJcoinsCoupons',
      icon: <MyProfileJcoins />,
    },
    {
      title: 'profile.myRewardsVoucher',
      icon: <ProfileMyRewards />,
    },

    {
      title: 'profile.findAndFollowFriends',
      icon: <NotificationProfile />,
    },
  ]

  const ProfileGeneralOption: Array<ProfileOptionProps> = [
    {
      title: 'profile.redemption',
      icon: <ProfileRedemption />,
    },
    {
      title: 'profile.termsAndConditions',
    },
    // {
    //   title: 'profile.supportAndFeedback',
    // },
    // {
    //   title: 'profile.deleteAccount',
    // },
    {
      title: 'profile.contactUs',
    },
    {
      title: account?.loggedIn ? 'profile.logoutTitle' : 'button.login',
    },
  ]

  useEffect(() => {
    const handleRemoveAccessToken = async () => await removeAccessTokenKey()

    if (deleteAccountResult.isSuccess) {
      setOpenModalDeleteAccount(false)
      handleRemoveAccessToken()
      messaging().deleteToken()
      dispatch(logout())
      navigation.reset({
        index: 0,
        routes: [{ name: 'SignIn' }],
      })
    }
    if (deleteAccountResult.isError) {
      showToastError({
        title: t('toast.failed'),
        message: t('error.deleteAccountFailed'),
      })
    }
  }, [deleteAccountResult])

  const handleLogout = async () => {
    setModalLogout(false)
    try {
      await axios.post(
        `${process.env.API_URL}${ApiRoutes.LOGOUT}`,
        {},
        {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${account?.token}`,
          },
        }
      )
    } catch (error) {
      console.error('Logout API call failed:', error)
    }
    await removeAccessTokenKey()
    messaging().deleteToken()
    Promise.all([dispatch(logout()), dispatch(clearCart())])
    navigation.reset({
      index: 0,
      routes: [{ name: 'SignIn' }],
    })
  }

  const profile: any = {
    'profile.termsAndConditions': () => navigation.navigate('TermPolicy'),
    'profile.myTrips': () => navigation.navigate('MyRide'),
    'profile.myJcoinsCoupons': () => navigation.navigate('MyCoins'),
    'profile.myRewardsVoucher': () => navigation.navigate('MyRewards'),
    'profile.myPost': () => navigation.navigate('MyPost'),
    'profile.notification': () => navigation.navigate('NotificationList'),
    'profile.logoutTitle': () => setModalLogout(true),
    'button.login': () => navigation.navigate('Splash'),
    'profile.deleteAccount': () => setOpenModalDeleteAccount(true),
    'profile.redemption': () => navigation.navigate('MerchantRedemption'),
    'profile.myPurchases': () => navigation.navigate('MyOrder'),
    'profile.findAndFollowFriends': () =>
      showToastInfo({ title: t('toast.info'), message: t('home.comingSoon') }),
    'profile.contactUs': () => navigation.navigate('ContactUs'),
  }

  const renderItem = (item: ProfileOptionProps) => (
    <TouchableOpacity
      onPress={
        account?.loggedIn || item?.title === 'button.login'
          ? profile[item.title]
          : () => setModalLogin(true)
      }
    >
      <HStack
        backgroundColor={Colors.white}
        alignItems={'center'}
        justifyContent={'center'}
        paddingX={5}
        height={50 * scaleH}
        borderRadius={15}
      >
        <Text size={18} font={'montserrat-medium'} color={Colors.text}>
          {t(item.title as any)}
        </Text>

        <View style={{ flex: 1 }} />

        <Next />
      </HStack>
    </TouchableOpacity>
  )

  return (
    <View
      style={[
        Layout.fill,
        {
          backgroundColor: Colors.primaryBgColors,
        },
      ]}
    >
      <Box
        position="absolute"
        top={Platform.select({ android: 10, ios: 12 })}
        right="5"
        zIndex={100}
        shadow="5"
      >
        <TouchableOpacity
          onPress={() =>
            account?.token
              ? navigation.navigate('ProfileSetting')
              : setModalLogin(true)
          }
          style={{
            backgroundColor: Colors.white,
            padding: 8 * scaleH,
          }}
        >
          <SettingIcon />
        </TouchableOpacity>
      </Box>
      <View position={'relative'} alignItems={'center'} zIndex={10}>
        {isFetching ? (
          <Center width="100%" height={180 * scaleH}>
            <ActivityIndicator size="large" />
          </Center>
        ) : (
          <Image
            source={{ uri: dataBannerHome?.content?.banner_image }}
            style={{ width: '100%', height: 180 * scaleH }}
            resizeMode="cover"
          />
        )}
        <View
          position={'absolute'}
          bottom={-55 * scaleH}
          width={Dimensions.get('window').width - 36}
          height={110 * scaleH}
          paddingTop={2.5}
          paddingLeft={5}
          backgroundColor={Colors.yellowBottomBar}
        >
          {account?.username ? (
            <HStack
              justifyContent={'space-between'}
              paddingRight={8}
              alignItems="center"
            >
              <View>
                <Text size={24} font="montserrat-bold" color={Colors.white}>
                  {t('profile.atLevel', {
                    level: account?.level ?? 2,
                  })}
                </Text>

                <HStack marginY={2}>
                  {account?.reach_distance !== undefined &&
                    account?.reach_distance !== 0 && (
                      <ProgressBar
                        progress={
                          account?.current_distance / account?.reach_distance
                        }
                        color={Colors.white}
                        style={{
                          height: 3,
                          width: 200,
                        }}
                      />
                    )}
                </HStack>

                <Text
                  size={14}
                  font="montserrat-medium"
                  color={Colors.white}
                  numberOfLines={2}
                  maxWidth={235 * scaleW}
                >
                  {t(
                    `profile.${
                      account?.level === 5 ? 'reachEnough' : 'reach_level_text'
                    }`,
                    {
                      distance_reach: account?.reach_distance ?? 72,
                      next_level: account?.level + 1 ?? 2,
                    }
                  )}
                </Text>
              </View>

              <Image
                source={{ uri: account?.icon_level }}
                style={{
                  height: 80 * scaleH,
                  width: 80 * scaleH,
                  borderRadius: 40 * scaleH,
                }}
              />
            </HStack>
          ) : (
            <VStack>
              <Text size={24} color={Colors.white} font="montserrat-bold">
                {t('profile.notLogin')}
              </Text>

              <View
                width={200}
                borderWidth={1}
                borderColor={Colors.white}
                marginY={3}
              />

              <Text size={14} color={Colors.white} font="montserrat-bold">
                {t('profile.loginToViewAchivement')}
              </Text>
            </VStack>
          )}
        </View>
      </View>

      <View alignItems={'center'}>
        <Modal animationType="fade" transparent={true} visible={modalLogout}>
          <View
            style={{
              flex: 1,
              justifyContent: 'center',
              alignItems: 'center',
              backgroundColor: 'rgba(0, 0, 0, 0.5)',
            }}
          >
            <View
              width={320}
              height={180}
              backgroundColor={Colors.white}
              alignItems={'center'}
              justifyContent={'center'}
              borderRadius={15}
            >
              <Text size={20} font="montserrat-bold" color={Colors.text}>
                {t('profile.logoutTitle')}
              </Text>
              <Text
                style={{
                  paddingHorizontal: 25,
                  marginVertical: 10,
                  textAlign: 'center',
                }}
                color={Colors.text}
              >
                {t('profile.logoutMessage')}
              </Text>

              <HStack justifyContent="space-between" width={'80%'}>
                <TouchableOpacity onPress={() => setModalLogout(false)}>
                  <Text color={Colors.blueText} font="montserrat-bold">
                    {t('profile.cancel')}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity onPress={handleLogout}>
                  <Text color={Colors.blueText} font="montserrat-bold">
                    {t('profile.confirm')}
                  </Text>
                </TouchableOpacity>
              </HStack>
            </View>
          </View>
        </Modal>
        <ScrollView
          backgroundColor={Colors.white}
          width={Dimensions.get('window').width - 38}
          height={height_screen * 0.63}
          showsVerticalScrollIndicator={false}
          marginTop={70 * scaleH}
        >
          <Box height={50 * scaleH} justifyContent="center">
            <Text
              font="montserrat-bold"
              color={Colors.text}
              size={18}
              style={{ marginLeft: 21 * scaleW }}
            >
              {t('profile.myAccount')}
            </Text>
          </Box>
          <FlatList
            data={ProfileListOption}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => renderItem(item)}
            scrollEnabled={false}
            ItemSeparatorComponent={() => (
              <Box
                height="1px"
                width={width_screen - 80 * scaleW}
                alignSelf="center"
                backgroundColor={Colors.grey800}
              />
            )}
          />
          <Box
            height="1px"
            alignSelf="center"
            width={width_screen - 80 * scaleW}
            marginTop={8 * scaleH}
            backgroundColor={Colors.grey800}
          />
          <Box
            height={50 * scaleH}
            justifyContent="center"
            marginTop={10 * scaleH}
          >
            <Text
              font="montserrat-bold"
              color={Colors.text}
              size={18}
              style={{ marginLeft: 21 * scaleW }}
            >
              {t('profile.general')}
            </Text>
          </Box>
          <FlatList
            data={
              account?.role === Role.CUSTOMER
                ? ProfileGeneralOption?.slice(1)
                : ProfileGeneralOption
            }
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => renderItem(item)}
            scrollEnabled={false}
            ItemSeparatorComponent={() => (
              <Box
                height="1px"
                width={width_screen - 80 * scaleW}
                alignSelf="center"
                backgroundColor={Colors.grey800}
              />
            )}
          />
        </ScrollView>
      </View>
      <ModalLoginRequired
        t={t}
        open={openModalLogin}
        onClose={() => setModalLogin(false)}
        onOk={() => {
          setModalLogin(false)
          navigation.navigate('SignIn')
        }}
      />
      <ModalDeleteAccount
        t={t}
        open={openModalDeleteAccount}
        onClose={() => setOpenModalDeleteAccount(false)}
        onOk={deleteAccount}
      />
    </View>
  )
}
