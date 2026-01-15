import React, { useEffect } from 'react'
import { HStack } from 'native-base'
import { Platform, TouchableOpacity, ViewStyle } from 'react-native'
import { Facebook, Google, WeChat } from '../../../theme/svgs'
import { AppleButton } from '@invertase/react-native-apple-authentication'
import { Apple } from '../../../theme/svgs/Apple'
import { appleAuth } from '@invertase/react-native-apple-authentication'
import { useAppleSignInMutation } from '../../../services/modules/auth'
import messaging from '@react-native-firebase/messaging'
import { StackNavigationProp } from '@react-navigation/stack'
import { RootStackParamList } from '../../../../@types/navigation'
import { platform } from 'os'

export interface SocialButtonProps {
  navigation: StackNavigationProp<
    RootStackParamList,
    'SignIn' | 'SignUp',
    undefined
  >
  styleView?: ViewStyle
}

export const SocialButton = ({ navigation, styleView }: SocialButtonProps) => {
  const [appleSignIn, appleSignInResult] = useAppleSignInMutation()

  const onAppleButtonPress = async () => {
    // performs login request
    const appleAuthRequestResponse = await appleAuth.performRequest({
      requestedOperation: appleAuth.Operation.LOGIN,
      // Note: it appears putting FULL_NAME first is important, see issue #293
      requestedScopes: [appleAuth.Scope.FULL_NAME, appleAuth.Scope.EMAIL],
    })

    // get current authentication state for user
    // /!\ This method must be tested on a real device. On the iOS simulator it always throws an error.

    const credentialState = await appleAuth.getCredentialStateForUser(
      appleAuthRequestResponse.user
    )

    console.log('appleAuthRequestResponse.user', appleAuthRequestResponse)

    // use credentialState response to ensure the user is authenticated
    if (credentialState === appleAuth.State.AUTHORIZED) {
      // user is authenticated

      const token = await messaging().getToken()

      appleSignIn({
        ...appleAuthRequestResponse,
        device_token: token,
      })
    }
  }

  useEffect(() => {
    if (appleSignInResult.isSuccess) {
      navigation.reset({
        index: 0,
        routes: [{ name: 'Tab' }],
      })
    }
  }, [appleSignInResult])

  return (
    <HStack justifyContent="center" space="5" style={styleView}>
      <TouchableOpacity>
        <Facebook />
      </TouchableOpacity>
      <TouchableOpacity>
        <Google />
      </TouchableOpacity>
      <TouchableOpacity>
        <WeChat />
      </TouchableOpacity>
      {Platform.OS === 'ios' && (
        <TouchableOpacity onPress={() => onAppleButtonPress()}>
          <Apple />
        </TouchableOpacity>
      )}
    </HStack>
  )
}
