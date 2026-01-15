import { TouchableOpacity } from 'react-native'
import React from 'react'
import { HStack, Input, Text } from 'native-base'
import { Colors } from '../../../theme/Variables'
import { width_screen } from '../../../ultis/Dimensions'
import { ClearCircleIcon } from '../../../theme/svgs'

export type InputMyProfileProps = {
  onChange: (value: string | Date) => void
  value: string
  name: 'username' | 'email'
  t: Function
  error: string
}

export const InputMyProfile = ({
  onChange,
  value,
  t,
  error,
  name,
}: InputMyProfileProps) => {
  return (
    <>
      {name === 'email' && (
        <Text fontFamily="Montserrat-Bold" color={Colors.text} mb="2">
          {t('profileSetting.newEmail')} : *
        </Text>
      )}
      <HStack
        w={name === 'email' ? width_screen - 40 : width_screen}
        bgColor="white"
        shadow="3"
        alignItems="center"
      >
        <Input
          w={width_screen - 30}
          p={2.5}
          borderWidth={0}
          onChangeText={onChange}
          value={value}
          placeholder={t(
            {
              username: 'auth.placeholderUsername',
              email: '',
            }[name]
          )}
          backgroundColor={'transparent.500'}
          fontSize={14}
          color={Colors.text}
        />
        {name === 'username' && (
          <TouchableOpacity onPress={() => onChange('')}>
            <ClearCircleIcon />
          </TouchableOpacity>
        )}
      </HStack>
      {error && (
        <Text color="red.600" fontSize="xs" ml="2" mt="1">
          {t(error as string)}
        </Text>
      )}
    </>
  )
}
