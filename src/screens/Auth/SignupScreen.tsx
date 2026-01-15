import React, { useEffect, useState, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { Center, HStack, VStack } from 'native-base'
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'
import { useForm } from 'react-hook-form'
import {
  ActivityIndicator,
  Dimensions,
  ImageBackground,
  Keyboard,
  TouchableOpacity,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { RootStackScreenProps } from '../../../@types/navigation'
import { HeaderAuth } from './components/HeaderAuth'
import { SocialButton } from './components/SocialButton'
import {
  Text,
  ScrollView,
  InputField,
  Button,
  ModalCustom,
} from '../../components'
import { Colors } from '../../theme/Variables'
import { scaleH, scaleW } from '../../ultis/Dimensions'
import {
  useRegisterMutation,
  useResendRegisterMutation,
  useVerifyOtpMutation,
} from '../../services/modules/auth'
import OTPInputView from '@twotalltotems/react-native-otp-input'
import { useTheme } from '../../hooks'

const SignupScreen = ({ navigation }: RootStackScreenProps<'SignUp'>) => {
  const { t } = useTranslation()
  const schema = yup.object().shape({
    user_name: yup.string().required('error.requireUsername'),
    email: yup
      .string()
      .email('error.errorEmail')
      .required('error.errorRequiredEmail'),
    password: yup
      .string()
      .required('error.errorRequiredPass')
      .min(8, 'error.errorLengthPass'),
  })
  const { control, handleSubmit, getValues } = useForm({
    resolver: yupResolver(schema),
  })
  const [signUp, signUpResult] = useRegisterMutation()
  const [verifyOtp, verifyOtpResult] = useVerifyOtpMutation()
  const [otp, setOTP] = useState<string>()
  const [showModalOtp, setShowModalOtp] = useState<boolean>(false)
  const otpRef = useRef<OTPInputView>(null)
  const { Images } = useTheme()

  useEffect(() => {
    if (!showModalOtp) {
      otp && setOTP('')
    }
  }, [showModalOtp])

  const [resendRegister, resendRegisterResult] = useResendRegisterMutation()
  const onSubmit = (data: any) => {
    signUp({
      username: data['user_name'],
      email: data['email'],
      password: data['password'],
    })
  }

  useEffect(() => {
    if (signUpResult.isSuccess) {
      Keyboard.dismiss()
      setShowModalOtp(true)
    }
  }, [signUpResult])

  useEffect(() => {
    if (verifyOtpResult.isSuccess) {
      setShowModalOtp(false)
      navigation.replace('SignIn')
    }
  }, [verifyOtpResult])

  useEffect(() => {
    if (resendRegisterResult.isSuccess) {
      setOTP('')
    }
  }, [resendRegisterResult])

  const handleSubmitOTP = () => {
    Keyboard.dismiss()
    verifyOtp({
      identity: getValues('email'),
      otp: otp as string,
    })
  }

  const handleResendCode = () => {
    Keyboard.dismiss()
    !resendRegisterResult.isLoading &&
      resendRegister({
        email: getValues('email'),
      })
  }

  return (
    <ImageBackground
      source={Images.background.background_authentication}
      style={{ flex: 1 }}
    >
      <SafeAreaView>
        <HeaderAuth navigation={navigation} />
        <ScrollView mt="7">
          {signUpResult.isLoading && (
            <VStack
              position={'absolute'}
              width={100}
              height={100}
              backgroundColor="#b1b1b1"
              top={Dimensions.get('window').width / 2}
              left={'35%'}
              alignItems={'center'}
              justifyContent={'center'}
              borderRadius={20}
            >
              <ActivityIndicator
                size={'large'}
                color="#fff"
              ></ActivityIndicator>
            </VStack>
          )}

          <VStack>
            <Text font="bold" color={Colors.white} size={32}>
              {`${t('auth.letGetStarted')}!`}
            </Text>
            <Text color={Colors.grey1000} size={20}>
              {`${t('auth.descriptionSignUp')}.`}
            </Text>
          </VStack>
          <VStack mt="12" space="6">
            {signUpResult.isError && (
              <Text color={Colors.error} size={20}>
                {signUpResult?.error?.data?.errors?.[0]?.message ||
                  signUpResult?.error?.data?.message}
              </Text>
            )}

            <InputField
              name="user_name"
              control={control}
              color={Colors.white}
            />
            <InputField name="email" control={control} color={Colors.white} />
            <InputField
              name="password"
              control={control}
              color={Colors.white}
            />
          </VStack>
          <HStack mt={58 * scaleH}>
            <Text color={Colors.white}>{t('auth.bySigningUp')} </Text>
            <TouchableOpacity onPress={() => navigation.navigate('TermPolicy')}>
              <Text color={Colors.blue}>{t('auth.termsAndConditions')}</Text>
            </TouchableOpacity>
          </HStack>
          <VStack mt={30 * scaleH} space="9">
            {/* <SocialButton navigation={navigation} /> */}
            <Button
              colorTitle={Colors.text}
              title={t('button.signUp') as string}
              customContainer={{
                backgroundColor: Colors.white,
                borderRadius: 28 * scaleW,
                marginBottom: 20,
              }}
              onPress={handleSubmit(onSubmit)}
            />
          </VStack>
        </ScrollView>
        <ModalCustom
          open={showModalOtp}
          onClose={() => setShowModalOtp(false)}
          close
        >
          {verifyOtpResult.isLoading && (
            <Center
              position="absolute"
              w="100%"
              h="100%"
              zIndex={10}
              bgColor="rgba(255,255,255,.5)"
            >
              <ActivityIndicator size="large" color={Colors.text} />
            </Center>
          )}
          <Center w="100%">
            <VStack space="5" alignItems="center" w="100%">
              <Text font="montserrat-bold" size={22} color={Colors.text}>
                {t('auth.mailboxVerification')}
              </Text>
              <Text color={Colors.text} center size={20}>
                {t('auth.descriptionMailboxVerification')}
              </Text>
              <OTPInputView
                autoFocusOnLoad={false}
                style={{
                  width: '100%',
                  height: 100 * scaleH,
                }}
                ref={otpRef}
                onCodeChanged={(code) => setOTP(code)}
                pinCount={4}
                code={otp}
                codeInputFieldStyle={{
                  height: 58 * scaleH,
                  width: 58 * scaleH,
                  borderRadius: 12 * scaleH,
                  fontSize: 24 * scaleH,
                  fontFamily: 'Montserrat-Medium',
                  color: Colors.text,
                }}
                selectionColor={Colors.green1000}
                codeInputHighlightStyle={{ borderColor: Colors.green1000 }}
              />

              {verifyOtpResult?.isError && (
                <Text color={Colors.error} size={20}>
                  {verifyOtpResult?.error?.data?.message}
                </Text>
              )}
              <TouchableOpacity onPress={handleResendCode}>
                <Text
                  font="montserrat-medium"
                  color={Colors.textGray}
                  underline
                  size={20}
                >
                  {t('auth.resendCode')}
                </Text>
              </TouchableOpacity>
              <Button
                disabled={otp?.length !== 4}
                titleSize={16}
                colorTitle={Colors.white}
                title={t('button.submit') as string}
                customContainer={{
                  backgroundColor:
                    otp?.length === 4 ? Colors.green1000 : Colors.grey800,
                  borderRadius: 20 * scaleW,
                }}
                onPress={handleSubmitOTP}
              />
            </VStack>
          </Center>
        </ModalCustom>
      </SafeAreaView>
    </ImageBackground>
  )
}

export default SignupScreen
