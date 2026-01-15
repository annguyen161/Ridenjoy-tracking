import React, { useEffect, useState } from 'react'
import {
  ActivityIndicator,
  Dimensions,
  Keyboard,
  TouchableWithoutFeedback,
} from 'react-native'
import { Box, VStack } from 'native-base'
import { Button, InputField, SafeAreaViewCustom, Text } from '../../components'
import { RootStackScreenProps } from '../../../@types/navigation'
import { useTranslation } from 'react-i18next'
import { scaleW, scaleH } from '../../ultis/Dimensions'
import { Colors } from '../../theme/Variables'
import { HeaderProfileSetting } from './components/HeaderProfileSetting'
import * as yup from 'yup'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { useChangePasswordMutation } from '../../services/modules/auth'
import { removeAccessTokenKey } from '../../ultis/LocalStorageUtils'
import messaging from '@react-native-firebase/messaging'
import { useDispatch } from 'react-redux'
import { clearCart } from '../../store/cart'
import { logout } from '../../store/account'

export const ChangePassword = ({
  navigation,
}: RootStackScreenProps<'ChangePassword'>) => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const [loading, setLoading] = useState<boolean>(false)
  const [changePassword, changePasswordResult] = useChangePasswordMutation()
  const schema = yup.object().shape({
    old_password: yup
      .string()
      .required('error.errorRequiredCurrentPass')
      .min(8, 'error.errorLengthPass'),
    new_password: yup
      .string()
      .required('error.errorRequiredNewPass')
      .min(8, 'error.errorLengthPass'),
  })
  const { control, handleSubmit } = useForm({
    resolver: yupResolver(schema),
  })

  const onSubmit = async (data: any) => {
    try {
      setLoading(true)
      Keyboard.dismiss()
      await changePassword({
        old_password: data['old_password'],
        new_password: data['new_password'],
      })
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (changePasswordResult.isSuccess) {
      removeAccessTokenKey()
      messaging().deleteToken()
      Promise.all([dispatch(logout()), dispatch(clearCart())])
      navigation.reset({
        index: 0,
        routes: [{ name: 'SignIn' }],
      })
    }
  }, [changePasswordResult])

  return (
    <SafeAreaViewCustom styleView={{ backgroundColor: Colors.white }}>
      <HeaderProfileSetting
        hideButton
        t={t}
        title="profile.changePassword"
        onPressBack={() => navigation.goBack()}
      />
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <Box bgColor={Colors.bgGray} pt="5" height="full">
          <VStack mt="1" space="6" mx="5">
            {changePasswordResult.isError && (
              <Text color={Colors.error} size={20}>
                {changePasswordResult.error?.data?.message}
              </Text>
            )}
            <InputField
              name="old_password"
              control={control}
              color={Colors.black}
              iconColor={Colors.black}
            />
            <InputField
              name="new_password"
              control={control}
              color={Colors.black}
              iconColor={Colors.black}
            />
            <Button
              colorTitle={Colors.white}
              title={t('button.submit') as string}
              customContainer={{
                backgroundColor: Colors.success,
                borderRadius: 28 * scaleW,
                marginTop: 20 * scaleH,
              }}
              onPress={handleSubmit(onSubmit)}
            />
            {(loading || changePasswordResult.isLoading) && (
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
          </VStack>
        </Box>
      </TouchableWithoutFeedback>
    </SafeAreaViewCustom>
  )
}
