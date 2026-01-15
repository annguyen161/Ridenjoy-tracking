import React, { useEffect, useState } from 'react'
import { ActivityIndicator, TouchableOpacity } from 'react-native'
import { Center, HStack, VStack } from 'native-base'
import { useTranslation } from 'react-i18next'
import { OtpInput } from 'react-native-otp-entry'
import { RootStackScreenProps } from '../../../@types/navigation'
import { SafeAreaViewCustom, ScrollView, Text, Button } from '../../components'
import { Colors } from '../../theme/Variables'
import { HeaderAuth } from './components/HeaderAuth'
import { scaleH, scaleW } from '../../ultis/Dimensions'
import {
  useResetPasswordSendOtpMutation,
  useResetPasswordVerifyOtpMutation,
} from '../../services/modules/auth'
import OTPInputView from '@twotalltotems/react-native-otp-input'

const VerificationScreen = ({
  navigation,
  route,
}: RootStackScreenProps<'Verification'>) => {
  const { t } = useTranslation()
  const [otp, setOTP] = useState<string>()
  const [isError, setError] = useState<string>()
  const [verifyOtp, verifyOtpResult] = useResetPasswordVerifyOtpMutation()
  const [sendOtp, sendOtpResult] = useResetPasswordSendOtpMutation()

  useEffect(() => {
    if (verifyOtpResult.isSuccess) {
      navigation.navigate('ResetPassword', {
        email: route?.params?.email,
        otp: otp as string,
      })
    }
    setError('')
  }, [verifyOtpResult])

  const onSubmit = () => {
    otp?.length === 4
      ? verifyOtp({
          identity: route?.params?.email,
          identity_type: 'email',
          otp: otp as string,
        })
      : setError('error.errorVerifyCode')
  }

  return (
    <SafeAreaViewCustom styleView={{ backgroundColor: Colors.white }}>
      {verifyOtpResult.isLoading && (
        <Center
          position="absolute"
          w="100%"
          h="100%"
          bgColor="rgba(255,255,255,.69)"
          zIndex={1}
        >
          <ActivityIndicator size="large" color={Colors.text} />
        </Center>
      )}
      <HeaderAuth navigation={navigation} />
      <ScrollView mt="7">
        <VStack space="4">
          <Text font="montserrat-medium" size={26} color={Colors.text}>
            {t('auth.emailVerification')}
          </Text>
          <Text font="montserrat-medium" color={Colors.grey1000}>
            {t('auth.descriptionMailboxVerification')}
          </Text>
          {(isError || verifyOtpResult.isError) && (
            <Text color={Colors.error}>
              {isError
                ? t(isError as any)
                : verifyOtpResult.error?.data?.message}
            </Text>
          )}
          <HStack>
            <OtpInput
              autoFocus
              numberOfDigits={4}
              focusStickBlinkingDuration={500}
              onTextChange={(otpValue) => setOTP(otpValue)}
              theme={{
                containerStyle: {
                  width: '50%',
                  paddingLeft: 20,
                  paddingVertical: 20,
                },
                filledPinCodeContainerStyle: {
                  backgroundColor: Colors.white,
                },
                pinCodeContainerStyle: {
                  borderWidth: 0,
                  backgroundColor: Colors.grey1000,
                  borderRadius: 5,
                  height: 10,
                  width: 10,
                },
                pinCodeTextStyle: {
                  fontSize: 50,
                  color: Colors.text,
                  position: 'absolute',
                  width: 30 * scaleW,
                },
              }}
            />
          </HStack>
          <TouchableOpacity
            onPress={() =>
              sendOtp({
                identity: route?.params?.email,
                identity_type: 'email',
              })
            }
          >
            <Text font="montserrat-medium" color={Colors.text}>
              {t('auth.resendCode').toUpperCase()}
            </Text>
          </TouchableOpacity>
          <Button
            colorTitle={Colors.white}
            title={t('button.verifyCode')}
            customContainer={{
              backgroundColor: Colors.text,
              borderRadius: 28 * scaleW,
            }}
            onPress={onSubmit}
          />
        </VStack>
      </ScrollView>
    </SafeAreaViewCustom>
  )
}

export default VerificationScreen
