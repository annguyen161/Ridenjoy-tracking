import { FormControl, Input as InputNativeBase, VStack } from 'native-base'
import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { TouchableOpacity } from 'react-native'
import { Controller, useController } from 'react-hook-form'
import { HidePass, ShowPass, Check } from '../../theme/svgs'
import { Text } from '../index'
import { Colors } from '../../theme/Variables'

export type InputFieldProps = {
  name:
    | 'user_name'
    | 'email'
    | 'password'
    | 'confirm_password'
    | 'old_password'
    | 'new_password'
  control: any
  color?: string
  iconColor?: string
}

const InputField = ({
  color = Colors.text,
  iconColor = Colors.white,
  ...props
}: InputFieldProps) => {
  const { field, fieldState } = useController(props)
  const { t } = useTranslation()
  const [hidePassword, setHidePassword] = useState(false)

  const getDetailByName = {
    user_name: {
      label: 'auth.username',
      placeholder: 'auth.placeholderUsername',
      type: 'username',
    },
    password: {
      label: 'auth.password',
      placeholder: 'auth.placeholderPassword',
      type: 'password',
    },
    email: {
      label: 'auth.email',
      placeholder: 'auth.placeholderEmail',
      type: 'default',
    },
    confirm_password: {
      label: 'auth.confirmPassword',
      placeholder: 'auth.placeholderConfirmPassword',
      type: 'password',
    },
    old_password: {
      label: 'auth.oldPassword',
      placeholder: 'auth.placeholderOldPassword',
      type: 'password',
    },
    new_password: {
      label: 'auth.newPassword',
      placeholder: 'auth.placeholderNewPassword',
      type: 'password',
    },
  }[props?.name as InputFieldProps['name']]

  const getIconPassword = (
    <TouchableOpacity
      style={{ marginBottom: 15 }}
      onPress={() => setHidePassword(!hidePassword)}
    >
      {!hidePassword ? (
        <HidePass fill={iconColor} />
      ) : (
        <ShowPass fill={iconColor} />
      )}
    </TouchableOpacity>
  )

  return (
    <VStack space="1">
      <Controller
        {...field}
        name={props?.name}
        render={({ field: { onChange, value } }) => (
          <FormControl
            isInvalid={fieldState?.error ? true : false}
            borderWidth={1}
            borderRadius="lg"
            px="4"
            borderColor={Colors.grey800}
          >
            <FormControl.Label>
              <Text font="normal" color={Colors.grey1000} uppercase>
                {t(getDetailByName?.label) as string}
              </Text>
            </FormControl.Label>
            <InputNativeBase
              pt={0}
              px={0}
              borderWidth={0}
              onChangeText={onChange}
              value={value}
              placeholder={t(getDetailByName?.placeholder) as string}
              rightElement={
                {
                  default: undefined,
                  password: getIconPassword,
                  username: <Check fill={iconColor} />,
                }[getDetailByName?.type]
              }
              secureTextEntry={
                getDetailByName?.type === 'password' && !hidePassword
              }
              backgroundColor={'transparent.500'}
              fontSize={14}
              color={color}
            />
          </FormControl>
        )}
        control={props?.control}
      />
      {fieldState?.error && (
        <Text size={14} color="red">
          {t(fieldState?.error?.message) as string}
        </Text>
      )}
    </VStack>
  )
}

export default InputField
