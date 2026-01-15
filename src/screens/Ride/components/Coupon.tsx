import {
  ActivityIndicator,
  ImageBackground,
  TouchableOpacity,
} from 'react-native'
import React from 'react'
import {
  scaleW,
  scaleH,
  width_screen,
  height_screen,
} from '../../../ultis/Dimensions'
import { Box, Center, CloseIcon, Image, Modal, VStack } from 'native-base'
import Text from '../../../components/Text/Text'
import { Colors } from '../../../theme/Variables'
import { useTranslation } from 'react-i18next'
import { Button } from '../../../components'

type CouponProps = {
  open: boolean | undefined
  onClose: () => void
  imgStop: string | undefined
  imgCoupon: string | undefined
  handleCollect: () => void
  loadingCollect: boolean
  errorCollect: string
  collected: 0 | 1
}

export const Coupon = ({
  open,
  onClose,
  imgStop,
  imgCoupon,
  handleCollect,
  loadingCollect,
  errorCollect,
  collected,
}: CouponProps) => {
  const { t } = useTranslation()
  return (
    <Modal
      isOpen={open}
      onClose={onClose}
      closeOnOverlayClick={false}
      p="0"
      size="lg"
    >
      {loadingCollect && (
        <Center
          position="absolute"
          width={width_screen}
          height={height_screen}
          bgColor={'rgba(0,0,0,.3)'}
          zIndex={200}
          bottom="0"
        >
          <ActivityIndicator size={'large'} color={Colors.white} />
        </Center>
      )}
      <Modal.Content backgroundColor="transparent" borderRadius="0">
        <Modal.Body p="0" _scrollview={{ scrollEnabled: false }}>
          <ImageBackground
            source={require('../../../theme/assets/images/bgCoupon.png')}
            style={{
              width: 350 * scaleW,
              height: 650 * scaleH,
            }}
            resizeMode="stretch"
          >
            <TouchableOpacity
              style={{
                position: 'absolute',
                top: 12 * scaleH,
                right: 16 * scaleH,
                zIndex: 10,
              }}
              onPress={onClose}
            >
              <Box backgroundColor={Colors.border} borderRadius="full" p="1">
                <CloseIcon size={4} color={Colors.lightBlue} />
              </Box>
            </TouchableOpacity>
            <Image
              source={{
                uri: imgStop,
              }}
              height={158 * scaleH}
            />
            <Center flex={1}>
              <VStack space="4" paddingTop={12 * scaleH}>
                <Text
                  font="montserrat-bold"
                  size={26}
                  color={Colors.text}
                  center
                  maxWidth="90%"
                >
                  {t('coupon.description', { nameStop: 'Joy' })}
                </Text>
                <Text
                  font="montserrat-medium"
                  size={18}
                  color={Colors.text}
                  center
                  maxWidth="90%"
                >
                  {t('coupon.claim')}
                </Text>
                <Image
                  height={204 * scaleH}
                  width={222 * scaleH}
                  source={{
                    uri: imgCoupon,
                  }}
                />
              </VStack>
              {!Boolean(collected) && (
                <Text color={Colors.red1000}>{errorCollect}</Text>
              )}
              {Boolean(collected) ? (
                <Text
                  size={18}
                  font="montserrat-medium"
                  color={Colors.textGray}
                >
                  {t('coupon.rewardAlreadyCollected')}
                </Text>
              ) : (
                <Button
                  colorTitle={Colors.white}
                  title={t('button.collect')}
                  customContainer={{
                    marginTop: 'auto',
                    marginBottom: 32 * scaleH,
                    backgroundColor: Colors.lightBlue,
                    borderRadius: 28 * scaleW,
                    height: 51 * scaleH,
                  }}
                  uppercase
                  width={222 * scaleH}
                  onPress={handleCollect}
                />
              )}
            </Center>
          </ImageBackground>
        </Modal.Body>
      </Modal.Content>
    </Modal>
  )
}
