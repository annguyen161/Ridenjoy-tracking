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
import {
  DataResetpassword,
  useResetPasswordMutation,
} from '../../services/modules/auth'

const ResetPasswordScreen = ({
  navigation,
  route,
}: RootStackScreenProps<'ResetPassword'>) => {
  const { t } = useTranslation()
  const schema = yup.object().shape({
    password: yup
      .string()
      .required('error.errorRequiredPass')
      .min(8, 'error.errorLengthPass'),
    confirm_password: yup
      .string()
      .required('error.errorRequiredPass')
      .oneOf([yup.ref('password')], 'error.errorConfirmPassword'),
  })
  const { control, handleSubmit } = useForm({
    resolver: yupResolver(schema),
  })
  const [resetPassword, resetPasswordResult] = useResetPasswordMutation()

  useEffect(() => {
    if (resetPasswordResult.isSuccess) {
      navigation.replace('SignIn')
    }
  }, [resetPasswordResult])

  const onSubmit = (data: { password: string; confirm_password: string }) => {
    resetPassword({
      identity: route?.params?.email,
      identity_type: 'email',
      otp: route?.params?.otp as string,
      password: data.password,
      confirm_password: data.confirm_password,
    } as DataResetpassword)
  }

  return (
    <SafeAreaViewCustom styleView={{ backgroundColor: Colors.white }}>
      {resetPasswordResult.isLoading && (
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
            {t('auth.resetPassword')}
          </Text>
          {resetPasswordResult.isError && (
            <Text color={Colors.error}>
              {resetPasswordResult.error?.data?.message}
            </Text>
          )}
          <InputField
            name="password"
            control={control}
            iconColor={Colors.black}
          />
          <InputField
            name="confirm_password"
            control={control}
            iconColor={Colors.black}
          />
          <Button
            colorTitle={Colors.white}
            title={t('button.submit')}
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

export default ResetPasswordScreen
