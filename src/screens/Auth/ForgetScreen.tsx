import React, { useEffect } from 'react'
import { ActivityIndicator } from 'react-native'
import { Center, VStack } from 'native-base'
import { useTranslation } from 'react-i18next'
import { useForm } from 'react-hook-form'
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'
import { RootStackScreenProps } from '../../../@types/navigation'
import {
  SafeAreaViewCustom,
  ScrollView,
  Text,
  InputField,
  Button,
} from '../../components'
import { Colors } from '../../theme/Variables'
import { HeaderAuth } from './components/HeaderAuth'
import { scaleW } from '../../ultis/Dimensions'
import { useResetPasswordSendOtpMutation } from '../../services/modules/auth'

const ForgetScreen = ({ navigation }: RootStackScreenProps<'Forget'>) => {
  const { t } = useTranslation()
  const schema = yup.object().shape({
    email: yup
      .string()
      .email('error.errorEmail')
      .required('error.errorRequiredEmail'),
  })
  const { control, handleSubmit, getValues } = useForm({
    resolver: yupResolver(schema),
  })
  const [sendOtp, sendOtpResult] = useResetPasswordSendOtpMutation()

  useEffect(() => {
    if (sendOtpResult.isSuccess) {
      navigation.navigate('Verification', { email: getValues('email') })
    }
  }, [sendOtpResult])

  const onSubmit = (data: { email: string }) => {
    sendOtp({
      identity: data.email,
      identity_type: 'email',
    })
  }

  return (
    <SafeAreaViewCustom styleView={{ backgroundColor: Colors.white }}>
      {sendOtpResult.isLoading && (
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
            {t('auth.forgotpassword')}?
          </Text>
          <Text font="montserrat-medium" color={Colors.grey1000}>
            {t('auth.descriptionForgotPassword')}
          </Text>
          <InputField name="email" control={control} />
          <Button
            colorTitle={Colors.white}
            title={t('button.continue')}
            customContainer={{
              backgroundColor: Colors.text,
              borderRadius: 28 * scaleW,
            }}
            onPress={handleSubmit(onSubmit)}
          />
        </VStack>
      </ScrollView>
    </SafeAreaViewCustom>
  )
}

export default ForgetScreen
