import React from 'react'
import { TouchableOpacity } from 'react-native'
import { HStack } from 'native-base'
import FastImage from 'react-native-fast-image'
import { Text } from '../../../components'
import { Colors } from '../../../theme/Variables'
import { Next } from '../../../theme/svgs'
import { scaleW } from '../../../ultis/Dimensions'
import { StackNavigationProp } from '@react-navigation/stack'
import { RootStackParamList } from '../../../../@types/navigation'

export type ItemProfileSettingProps = {
  t: Function
  name:
    | 'photo'
    | 'username'
    | 'gender'
    | 'date_of_birth'
    | 'email'
    | 'password'
    | 'privacy'
    | 'reveal_avt'
    | 'batteryOptimization'
    | 'address'
  data: string | Date | number
  navigation: StackNavigationProp<
    RootStackParamList,
    'ProfileSetting',
    undefined
  >
  disable?: boolean
  content?: string
}

export const ItemProfileSetting = ({
  t,
  name,
  data,
  navigation,
  disable,
  content,
}: ItemProfileSettingProps) => {
  const getDetailByName = {
    photo: 'profileSetting.profilePhoto',
    username: 'profile.name',
    gender: 'profileSetting.gender',
    date_of_birth: 'profileSetting.birthday',
    email: 'auth.email',
    password: 'auth.password',
    address: 'profile.address',
    privacy: 'profileSetting.privacy',
    reveal_avt: 'profileSetting.privacy',
    batteryOptimization: 'profileSetting.batteryOptimization',
  }[name as ItemProfileSettingProps['name']]
  return (
    <TouchableOpacity
      disabled={disable}
      onPress={() =>
        navigation.navigate('MyProfile', {
          name: name,
          [name === 'photo' ? 'photo' : 'data']: data,
        })
      }
    >
      <HStack justifyContent="space-between" alignItems="center">
        <Text size={18} font="montserrat-bold" color={Colors.text}>
          {t(getDetailByName)}
        </Text>
        <HStack alignItems="center" space="2.5">
          {name === 'photo' ? (
            <FastImage
              source={{
                uri: data as string,
                cache: FastImage.cacheControl.immutable,
              }}
              style={{
                height: 50,
                width: 50,
                borderRadius: 25,
              }}
            />
          ) : (
            <Text
              color={Colors.textGray}
              font="montserrat-medium"
              style={{ overflow: 'hidden' }}
              maxWidth={220 * scaleW}
              numberOfLines={1}
            >
              {content ?? data}
            </Text>
          )}
          <Next />
        </HStack>
      </HStack>
    </TouchableOpacity>
  )
}
