import React from 'react'
import { Platform, TouchableOpacity } from 'react-native'
import { HStack, Box, Image } from 'native-base'
import { StackNavigationProp } from '@react-navigation/stack'
import { GoBack } from '../../../theme/svgs/GoBack'
import { RootStackParamList } from '../../../../@types/navigation'
import { useTheme } from '../../../hooks'
import { scaleH, scaleW } from '../../../ultis/Dimensions'

export type HeaderAuthProps = {
  navigation: StackNavigationProp<
    RootStackParamList,
    'SignIn' | 'SignUp' | 'Forget' | 'Verification' | 'ResetPassword',
    undefined
  >
  onPress?: () => void
}

export const HeaderAuth = ({ navigation, onPress }: HeaderAuthProps) => {
  const { Images } = useTheme()
  const goBack = () => {
    navigation.canGoBack() ? navigation.goBack() : navigation.replace('Tab')
  }
  return (
    <HStack
      justifyContent="space-between"
      alignItems="center"
      px="4"
      pt={Platform.OS === 'android' ? '4' : '0'}
    >
      <TouchableOpacity onPress={() => onPress || goBack()}>
        <GoBack />
      </TouchableOpacity>
      <Image
        source={Images.logo.auth}
        height={90 * scaleH}
        width={270 * scaleW}
        resizeMode="contain"
      />
      <Box width={18} height={18} />
    </HStack>
  )
}
