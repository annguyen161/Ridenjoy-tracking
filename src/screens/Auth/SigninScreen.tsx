import React, { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { HStack, VStack, Switch } from 'native-base'
import {
  ActivityIndicator,
  Dimensions,
  TouchableOpacity,
  Platform,
  ImageBackground,
} from 'react-native'
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'
import { useForm } from 'react-hook-form'
import { useDispatch, useSelector } from 'react-redux'
import { RootStackScreenProps } from '../../../@types/navigation'
import { HeaderAuth } from './components/HeaderAuth'
import { SocialButton } from './components/SocialButton'
import { Text, ScrollView, InputField, Button } from '../../components'
import { Colors } from '../../theme/Variables'
import { scaleH, scaleW, width_screen } from '../../ultis/Dimensions'
import { useLoginMutation } from '../../services/modules/auth'
import { storeDataAuth } from '../../store/account'
import { storeAccessTokenKey } from '../../ultis/LocalStorageUtils'
import messaging from '@react-native-firebase/messaging'
import { showToastInfo } from '../../ultis/toastUtil'
import { PERMISSIONS } from 'react-native-permissions'
import { requestPermission } from '../../ultis/PermissionUtils'
import { useTheme } from '../../hooks'
import { SafeAreaView } from 'react-native-safe-area-context'
import DeviceInfo from 'react-native-device-info'

const SigninScreen = ({ navigation }: RootStackScreenProps<'SignIn'>) => {
  const { t } = useTranslation()
  const schema = yup.object().shape({
    email: yup
      .string()
      .email('error.errorEmail')
      .required('error.errorRequiredEmail'),
    password: yup
      .string()
      .required('error.errorRequiredPass')
      .min(8, 'error.errorLengthPass'),
  })
  const { control, handleSubmit } = useForm({
    resolver: yupResolver(schema),
  })
  const [login, loginResult] = useLoginMutation()
  const [loading, setLoading] = useState<boolean>(false)
  const dispatch = useDispatch()
  const [toggleRememberMe, setToggleRememberMe] = useState<boolean>(true)
  const [toggleTermCondition, setToggleTermCondition] = useState<boolean>(true)
  const switchRef = useRef(null)
  const { Images } = useTheme()
  const [uniqueId, setUniqueId] = useState<string | null>(null)

  useEffect(() => {
    const fetchUniqueId = async () => {
      try {
        const id = await DeviceInfo.getUniqueId()
        setUniqueId(id)
      } catch (error) {
        console.error('Error getting uniqueId:', error)
      }
    }

    fetchUniqueId()
  }, [])

  const onSubmit = async (data: any) => {
    const fcm = await messaging().getToken()
    login({
      email: data['email'],
      password: data['password'],
      device_type: Platform.OS,
      fcm_token: fcm,
      unique_id_device: uniqueId,
    })
  }

  useEffect(() => {
    const handleSuccessLogin = async () => {
      if (loginResult.isSuccess) {
        setLoading(true)
        dispatch(storeDataAuth(loginResult.data.content))

        if (toggleRememberMe) {
          await storeAccessTokenKey(loginResult.data?.content?.token ?? '')
        }

        setLoading(false)

        navigation.reset({
          index: 0,
          routes: [{ name: 'Wellcome' }],
        })
      }
    }

    handleSuccessLogin()
  }, [loginResult])

  return (
    <ImageBackground
      source={Images.background.background_authentication}
      style={{ flex: 1 }}
    >
      <SafeAreaView>
        <HeaderAuth navigation={navigation} />
        <ScrollView mt="7">
          {(loginResult.isLoading || loading) && (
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
            <Text font="bold" color={Colors.white} size={34}>
              {`${t('auth.welcomeBack')}!`}
            </Text>
            <Text color={Colors.grey1000} size={20}>
              {`${t('auth.descriptionSignIn')}.`}
            </Text>
          </VStack>

          <VStack mt="12" space="6">
            {loginResult.isError && (
              <Text color={Colors.error} size={20}>
                {loginResult.error?.data?.message}
              </Text>
            )}

            <InputField name="email" control={control} color={Colors.white} />
            <InputField
              name="password"
              control={control}
              color={Colors.white}
            />
          </VStack>
          <HStack justifyContent="flex-end">
            <TouchableOpacity
              style={{ paddingVertical: 10, paddingLeft: 10 }}
              onPress={() => navigation.navigate('Forget')}
            >
              <Text color={Colors.blue} size={20}>
                {t('auth.forget')}?
              </Text>
            </TouchableOpacity>
          </HStack>
          <VStack space="2.5" mt="2">
            <HStack justifyContent="space-between" alignItems="center">
              <Text color={Colors.white} size={20}>
                {t('auth.rememberMe')}
              </Text>
              <Switch
                onValueChange={(val) => setToggleRememberMe(val)}
                ref={switchRef.current}
                defaultIsChecked={toggleRememberMe}
                size="md"
                onTrackColor={Colors.green800}
              />
            </HStack>
            <HStack justifyContent="space-between" alignItems="center">
              <HStack>
                <Text color={Colors.white} size={20}>
                  {t('auth.iAgreeWithThe')}{' '}
                </Text>
                <TouchableOpacity
                  onPress={() => navigation.navigate('TermPolicy')}
                >
                  <Text color={Colors.blue} size={20}>
                    {t('auth.termsAndConditions')}
                  </Text>
                </TouchableOpacity>
              </HStack>
              <Switch
                onValueChange={(val) => setToggleTermCondition(val)}
                defaultIsChecked={toggleTermCondition}
                size="md"
                onTrackColor={Colors.green800}
              />
            </HStack>
          </VStack>
          <Button
            disabled={!toggleTermCondition}
            colorTitle={Colors.text}
            title={t('button.login') as string}
            customContainer={{
              backgroundColor: toggleTermCondition
                ? Colors.white
                : Colors.textGray,
              borderRadius: 28 * scaleW,
              marginTop: 50 * scaleH,
            }}
            onPress={handleSubmit(onSubmit)}
          />
          <VStack mt="6" space="5">
            <TouchableOpacity
              style={{ flexDirection: 'row', width: width_screen * 0.65 }}
              onPress={() => navigation.navigate('SignUp')}
            >
              <Text color={Colors.grey1000} size={20}>
                {t('auth.noAccount')}
                {'  '}
              </Text>
              <Text color={Colors.blue} size={20}>
                {t('auth.registerANewAccount')}
              </Text>
            </TouchableOpacity>
            {/* <SocialButton navigation={navigation} /> */}
          </VStack>
        </ScrollView>
      </SafeAreaView>
    </ImageBackground>
  )
}

export default SigninScreen
