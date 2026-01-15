import React, { useEffect, useState } from 'react'
import { ImageBackground, Platform, TouchableOpacity } from 'react-native'
import { Box, Center, HStack, VStack } from 'native-base'
import QRCode from 'react-native-qrcode-svg'
import { useSelector } from 'react-redux'
import messaging from '@react-native-firebase/messaging'
import {
  handleCheckOfOldDevice,
  height_screen,
  scaleH,
  scaleW,
  width_screen,
} from '../../../ultis/Dimensions'
import { GoBack } from '../../../theme/svgs'
import {
  Button,
  SafeAreaViewCustom,
  ScrollView,
  Text,
} from '../../../components'
import { Colors } from '../../../theme/Variables'
import { roundNumber } from '../../../ultis/NumberUtils'
import { ArrowStop } from '../../../theme/svgs/ArrowStop'
import { CouponType } from '../../../services/modules/enjoy'
import { ModalSuccessScanQR } from './ModalSuccessScanQR'
import { HeaderProfileSetting } from '../../Profile/components/HeaderProfileSetting'
import { accountSelector } from '../../../store/selector/AccountSelector'

export type ModalRedeemRewardProps = {
  t: Function
  onClose: () => void
  data: CouponType
  nameStop: string
}

export const ModalRedeemReward = ({
  onClose,
  t,
  data,
  nameStop,
}: ModalRedeemRewardProps) => {
  const [redeemed, setRedeemed] = useState<boolean>(false)
  const [showModalSuccess, setShowModalSuccess] = useState<boolean>(false)
  const account = useSelector(accountSelector)

  useEffect(() => {
    const unsubscribe = messaging().onMessage(() => {
      setShowModalSuccess(true)
    })

    return unsubscribe
  }, [])

  return (
    <Box
      position="absolute"
      zIndex={10}
      h={height_screen}
      w={width_screen}
      bgColor="white"
      pt={
        (Platform.OS === 'ios' ? (handleCheckOfOldDevice() ? 65 : 27) : 0) *
        scaleH
      }
    >
      <SafeAreaViewCustom>
        {!nameStop ? (
          <HeaderProfileSetting
            hideButton
            t={t}
            title="profile.myRewards"
            onPressBack={onClose}
          />
        ) : (
          <TouchableOpacity
            onPress={onClose}
            style={{ marginLeft: 16 * scaleW, marginBottom: 35 * scaleH }}
          >
            <HStack pt="5" space="2.5" alignItems="center">
              <GoBack />
              <Text font="montserrat-medium" size={22} color={Colors.text}>
                {t('button.back')}
              </Text>
            </HStack>
          </TouchableOpacity>
        )}
        <ScrollView
          bgColor={redeemed ? Colors.bgGray : 'transparent'}
          pt={redeemed ? 5 : 0}
        >
          <Box alignItems="center">
            {!redeemed && (
              <Text
                center
                size={22}
                font="montserrat-bold"
                color={Colors.text600}
                style={{ marginBottom: 48 * scaleH, marginTop: 20 * scaleH }}
              >
                {t('coupon.descriptionMyreward')}
              </Text>
            )}
            <ImageBackground
              source={require('../../../theme/assets/images/bgVoucher.png')}
              style={{ width: 375 * scaleW, height: 125 * scaleH }}
              resizeMode="stretch"
            >
              <Box ml="6" mt="2" flex={1}>
                <HStack justifyContent="space-between" alignItems="center">
                  <Text
                    color={Colors.green700}
                    font="montserrat-medium"
                    size={26}
                  >
                    {roundNumber(Number(data?.percent))}%{' '}
                    <Text
                      color={Colors.green700}
                      font="montserrat-bold"
                      size={30}
                      uppercase
                    >
                      {t('myCoins.off')}
                    </Text>
                    {'\n'}
                    <Text>{data?.description}</Text>
                  </Text>
                </HStack>
                <HStack
                  marginTop="auto"
                  marginBottom={10 * scaleH}
                  alignItems="center"
                  space="2"
                >
                  <Text uppercase color={Colors.text} font="montserrat-bold">
                    {data?.parkingName}
                  </Text>
                  <ArrowStop />
                </HStack>
              </Box>
            </ImageBackground>
            {redeemed ? (
              <VStack space="10" mt="6" alignItems="center">
                <Text color={Colors.black}>{t('coupon.qrDescription')}</Text>
                <QRCode
                  value={`vo_${data?.id}_${account?.id}`}
                  size={150 * scaleH}
                />
              </VStack>
            ) : (
              <Center>
                <Button
                  colorTitle={Colors.white}
                  title={t('button.redeem')}
                  customContainer={{
                    backgroundColor: Colors.green1000,
                    borderRadius: 12 * scaleW,
                    height: 55 * scaleH,
                    width: 190 * scaleW,
                    marginTop: 55 * scaleH,
                  }}
                  onPress={() => {
                    setRedeemed(true)
                  }}
                  uppercase={false}
                />
              </Center>
            )}
          </Box>
        </ScrollView>
      </SafeAreaViewCustom>
      <ModalSuccessScanQR
        data={data}
        open={showModalSuccess}
        onClose={() => setShowModalSuccess(false)}
      />
    </Box>
  )
}
