import React from 'react'
import { ImageBackground } from 'react-native'
import { Box, HStack, VStack } from 'native-base'
import { useTranslation } from 'react-i18next'
import { Modal } from 'native-base'
import { Text } from '../../../components'
import { Colors } from '../../../theme/Variables'
import { scaleH, scaleW } from '../../../ultis/Dimensions'
import { ArrowStop } from '../../../theme/svgs/ArrowStop'
import { roundNumber } from '../../../ultis/NumberUtils'
import { CouponType } from '../../../services/modules/profile'

export type ModalSuccessScanQRProps = {
  open: boolean
  onClose: () => void
  data: CouponType
  customer?: boolean
}

export const ModalSuccessScanQR = ({
  open,
  onClose,
  data,
  customer,
}: ModalSuccessScanQRProps) => {
  const { t } = useTranslation()

  return (
    <Modal isOpen={open} onClose={onClose} size="lg" safeAreaTop>
      <Modal.Content borderRadius="3xl" mb={90 * scaleH}>
        <Modal.Body>
          {customer && (
            <VStack width="full" space="2" alignItems="center" pb="2">
              <Text color={Colors.green1000} size={26} font="montserrat-medium">
                {t('coupon.congratulations')}
              </Text>
              <Text color={Colors.green1000} size={26} font="montserrat-medium">
                {t('coupon.couponUsed')}
              </Text>
            </VStack>
          )}
          <Box>
            <ImageBackground
              source={require('../../../theme/assets/images/bgVoucher.png')}
              style={{ width: 300 * scaleW, height: 120 * scaleH }}
              resizeMode="stretch"
            >
              <Box ml="6" mt="2" flex={1}>
                <HStack justifyContent="space-between" alignItems="center">
                  <Text
                    color={Colors.greyCoupon}
                    font="montserrat-medium"
                    size={26}
                  >
                    {roundNumber(Number(data?.percent))}%{' '}
                    <Text
                      color={Colors.greyCoupon}
                      font="montserrat-bold"
                      size={30}
                      uppercase
                    >
                      {t('myCoins.off')}
                    </Text>
                    {'\n'}
                    <Text color={Colors.greyCoupon}>{data?.description}</Text>
                  </Text>
                </HStack>
                <HStack
                  marginTop="auto"
                  marginBottom={10 * scaleH}
                  alignItems="center"
                  space="2"
                >
                  <Text
                    uppercase
                    color={Colors.greyCoupon}
                    font="montserrat-bold"
                  >
                    {data?.parking?.parking_name ?? data?.parkingName}
                  </Text>
                  <ArrowStop fill={Colors.greyCoupon} />
                </HStack>
              </Box>
            </ImageBackground>
          </Box>
        </Modal.Body>
      </Modal.Content>
    </Modal>
  )
}
