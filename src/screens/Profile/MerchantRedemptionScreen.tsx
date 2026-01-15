import { useState } from 'react'
import { ActivityIndicator, Platform, StyleSheet } from 'react-native'
import { Center, VStack } from 'native-base'
import QRCodeScanner from 'react-native-qrcode-scanner'
import { BarCodeReadEvent, RNCamera } from 'react-native-camera'
import { useTranslation } from 'react-i18next'
import { Button, SafeAreaViewCustom, Text } from '../../components'
import { Colors } from '../../theme/Variables'
import { RootStackScreenProps } from '../../../@types/navigation'
import { HeaderProfileSetting } from './components/HeaderProfileSetting'
import {
  height_screen,
  scaleH,
  scaleW,
  width_screen,
} from '../../ultis/Dimensions'
import {
  CouponType,
  useScanQRCodeMutation,
} from '../../services/modules/profile'
import { ModalSuccessScanQR } from '../Ride/components/ModalSuccessScanQR'

const MerchantRedemptionScreen = ({
  navigation,
}: RootStackScreenProps<'MerchantRedemption'>) => {
  const { t } = useTranslation()
  const [showModalSuccess, setShowModalSuccess] = useState<boolean>(false)
  const [errorScanVoucher, setErrorScanVoucher] = useState<string>('')
  const [scanVoucher, { isLoading, data }] = useScanQRCodeMutation()

  const handleScanVoucher = async (e: BarCodeReadEvent) => {
    try {
      const resultScanVoucher = await scanVoucher({ qr_code: e?.data }).unwrap()
      resultScanVoucher?.content?.used && setShowModalSuccess(true)
      resultScanVoucher?.content?.transaction_id &&
        navigation.navigate('OrderDetail', {
          orderId: resultScanVoucher?.content?.id,
          responseOrder: resultScanVoucher?.content,
        })
    } catch (error) {
      setErrorScanVoucher(error?.data?.content || t('error.scanVoucherFailed'))
    }
  }

  return (
    <SafeAreaViewCustom styleView={{ backgroundColor: Colors.white }}>
      <HeaderProfileSetting
        hideButton
        t={t}
        title={t('profile.qrcodeScanner').toUpperCase()}
        onPressBack={navigation.goBack}
      />
      {isLoading ? (
        <Center
          bgColor={Colors.bgSpinnerLight}
          w={width_screen}
          h={height_screen}
          position="absolute"
          zIndex={1000}
        >
          <VStack>
            <ActivityIndicator size="large" color={Colors.text} />
            <Text font="montserrat-medium" color={Colors.textDayTime}>
              {t('profile.pleaseWaitAFewMinute')}
            </Text>
          </VStack>
        </Center>
      ) : (
        !showModalSuccess && (
          <Center marginTop={100 * scaleH}>
            {errorScanVoucher ? (
              <Text
                size={18}
                font="montserrat-medium"
                color={Colors.red1000}
                marginHorizontal={25 * scaleW}
              >
                {errorScanVoucher}
              </Text>
            ) : (
              <QRCodeScanner
                onRead={handleScanVoucher}
                flashMode={RNCamera.Constants.FlashMode.off}
                containerStyle={{
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
                cameraStyle={{
                  width: Platform.OS === 'ios' ? 400 * scaleW : 100 * scaleW,
                  height: 400 * scaleH,
                }}
              />
            )}
          </Center>
        )
      )}
      {errorScanVoucher && (
        <Button
          title={t('button.continue')}
          colorTitle={Colors.white}
          width={width_screen - 40}
          customContainer={styles.buttonContinue}
          onPress={() => setErrorScanVoucher('')}
        />
      )}
      <ModalSuccessScanQR
        data={data?.content?.coupon as CouponType}
        open={showModalSuccess}
        onClose={() => setShowModalSuccess(false)}
      />
    </SafeAreaViewCustom>
  )
}

export default MerchantRedemptionScreen

const styles = StyleSheet.create({
  buttonContinue: {
    backgroundColor: Colors.green1000,
    borderRadius: 30 * scaleH,
    position: 'absolute',
    bottom: 50 * scaleH,
    left: 20,
    right: 20,
  },
})
