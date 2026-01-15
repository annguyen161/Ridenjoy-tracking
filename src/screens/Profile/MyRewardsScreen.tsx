import { useTranslation } from 'react-i18next'
import { useEffect, useRef, useState } from 'react'
import {
  ActivityIndicator,
  ImageBackground,
  TouchableOpacity,
} from 'react-native'
import messaging from '@react-native-firebase/messaging'
import { RootStackScreenProps } from '../../../@types/navigation'
import { SafeAreaViewCustom, ScrollView, Text } from '../../components'
import { Colors } from '../../theme/Variables'
import { HeaderProfileSetting } from './components/HeaderProfileSetting'
import { scaleH, scaleW } from '../../ultis/Dimensions'
import { Box, Center, HStack, VStack } from 'native-base'
import { ArrowStop } from '../../theme/svgs/ArrowStop'
import { useRewardQuery } from '../../services/modules/profile'
import { roundNumber } from '../../ultis/NumberUtils'
import { ModalRedeemReward } from '../Ride/components/ModalReedemReward'
import { CouponType } from '../../services/modules/enjoy'

export enum TypeVoucher {
  NotGet,
  Get,
}

const MyRewardsScreen = ({
  navigation,
  route,
}: RootStackScreenProps<'MyRewards'>) => {
  const { t } = useTranslation()
  const {
    data: myRewards,
    isFetching,
    refetch: refetchMyRewards,
  } = useRewardQuery()
  const [showModalReedem, setShowModalReedem] = useState<boolean>(false)
  const voucherRef = useRef<CouponType | null>(null)

  useEffect(() => {
    const unsubscribe = messaging().onMessage(() => {
      refetchMyRewards()
    })

    return unsubscribe
  }, [])

  return (
    <SafeAreaViewCustom styleView={{ backgroundColor: Colors.white }}>
      <HeaderProfileSetting
        hideButton
        t={t}
        title="profile.myRewards"
        onPressBack={() => navigation.goBack()}
      />
      <ScrollView bgColor={Colors.bgGray}>
        <Text
          size={18}
          font="montserrat-bold"
          color={Colors.text600}
          marginTop={26 * scaleH}
        >
          {t('myCoins.yourCoupons')}
        </Text>
        {!route?.params?.nameStop && isFetching ? (
          <Center position="absolute" w="100%" h="100%" zIndex={1}>
            <ActivityIndicator size="large" color={Colors.text} />
          </Center>
        ) : (
          <VStack space="6" py="5" alignItems="center">
            {(route?.params?.coupons || myRewards?.content)?.map(
              (item, index) => (
                <ImageBackground
                  source={require('../../theme/assets/images/bgVoucher.png')}
                  style={{ width: '100%', height: 125 * scaleH }}
                  key={index}
                >
                  <Box ml="6" mt="2" flex={1}>
                    <HStack justifyContent="space-between" alignItems="center">
                      <VStack>
                        <Text
                          color={Colors.green700}
                          font="montserrat-bold"
                          size={30}
                          uppercase
                        >
                          {roundNumber(Number(item?.percent))}%{' '}
                          {t('myCoins.off')}
                        </Text>
                        <Text color={Colors.green700}>{item?.description}</Text>
                      </VStack>
                      <TouchableOpacity
                        disabled={Boolean(item?.used)}
                        style={{
                          borderColor:
                            Colors[item?.used ? 'textDayTime' : 'red600'],
                          borderWidth: 1 * scaleH,
                          paddingVertical: 4 * scaleH,
                          paddingHorizontal: 14 * scaleW,
                          borderRadius: 5 * scaleH,
                          marginRight: 10 * scaleW,
                        }}
                        onPress={() => {
                          setShowModalReedem(true)
                          voucherRef.current = {
                            ...item,
                            parkingName:
                              route?.params?.nameStop ||
                              item?.parking?.parking_name,
                          }
                        }}
                      >
                        <Text
                          font="montserrat-bold"
                          color={Colors[item?.used ? 'textDayTime' : 'red600']}
                          uppercase
                        >
                          {t(`myCoins.${item?.used ? 'used' : 'use'}`)}
                        </Text>
                      </TouchableOpacity>
                    </HStack>
                    <HStack
                      marginTop="auto"
                      marginBottom={10 * scaleH}
                      alignItems="center"
                      space="2"
                    >
                      <Text
                        uppercase
                        color={Colors.text}
                        font="montserrat-bold"
                      >
                        {route?.params?.nameStop || item?.parking?.parking_name}
                      </Text>
                      <ArrowStop />
                    </HStack>
                  </Box>
                </ImageBackground>
              )
            )}
          </VStack>
        )}
      </ScrollView>
      {showModalReedem && (
        <ModalRedeemReward
          t={t}
          onClose={() => {
            setShowModalReedem(false)
            voucherRef.current = null
          }}
          data={voucherRef.current as CouponType}
          nameStop={route?.params?.nameStop as string}
        />
      )}
    </SafeAreaViewCustom>
  )
}

export default MyRewardsScreen
