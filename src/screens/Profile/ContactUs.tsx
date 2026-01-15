import React, { useEffect, useState } from 'react'
import { TouchableOpacity } from 'react-native'
import { Box, HStack, VStack } from 'native-base'
import { SafeAreaViewCustom, Text } from '../../components'
import { RootStackScreenProps } from '../../../@types/navigation'
import { useTranslation } from 'react-i18next'
import { scaleW, scaleH } from '../../ultis/Dimensions'
import { Colors } from '../../theme/Variables'
import { useDeleteAccountMutation } from '../../services/modules/auth'
import { removeAccessTokenKey } from '../../ultis/LocalStorageUtils'
import messaging from '@react-native-firebase/messaging'
import { useDispatch } from 'react-redux'
import { logout } from '../../store/account'
import { GoBack } from '../../theme/svgs'
import { ModalDeleteAccount } from './components/ModalDeleteAccount'
import { showToastError } from '../../ultis/toastUtil'
import { HeaderProfileSetting } from './components/HeaderProfileSetting'

export const ContactUs = ({
  navigation,
}: RootStackScreenProps<'ContactUs'>) => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const [openModalDeleteAccount, setOpenModalDeleteAccount] =
    useState<boolean>(false)
  const [deleteAccount, deleteAccountResult] = useDeleteAccountMutation()

  useEffect(() => {
    const handleRemoveAccessToken = async () => await removeAccessTokenKey()

    if (deleteAccountResult.isSuccess) {
      setOpenModalDeleteAccount(false)
      handleRemoveAccessToken()
      messaging().deleteToken()
      dispatch(logout())
      navigation.reset({
        index: 0,
        routes: [{ name: 'SignIn' }],
      })
    }
    if (deleteAccountResult.isError) {
      showToastError({
        title: t('toast.failed'),
        message: t('error.deleteAccountFailed'),
      })
    }
  }, [deleteAccountResult])

  return (
    <SafeAreaViewCustom styleView={{ backgroundColor: Colors.white }}>
      <HeaderProfileSetting
        hideButton
        t={t}
        title="contact.contactUs"
        onPressBack={() => navigation.goBack()}
      />

      <VStack space="4" bgColor={Colors.bgGray} h="100%">
        <Box>
          <HStack
            justifyContent="center"
            marginTop={30 * scaleW}
            marginBottom={9 * scaleH}
          >
            <Text font="montserrat-bold" color={Colors.text} center>
              {t('contact.des1')}
            </Text>
            <Text
              font="montserrat-bold"
              color={Colors.blueText100}
              center
              underline
            >
              admin@movenjoy.sg
            </Text>
          </HStack>

          <Text
            marginTop={30 * scaleW}
            font="montserrat-bold"
            marginBottom={9 * scaleH}
            color={Colors.text}
            center
          >
            {t('contact.des2')}
          </Text>
          <Text
            font="montserrat-bold"
            marginBottom={9 * scaleH}
            color={Colors.text}
            center
          >
            {t('contact.des3')}
          </Text>
          <HStack justifyContent="center">
            <Text
              marginTop={30 * scaleW}
              font="montserrat-bold"
              marginBottom={9 * scaleH}
              color={Colors.text}
              center
            >
              {t('contact.des4')}
            </Text>
            <TouchableOpacity onPress={() => setOpenModalDeleteAccount(true)}>
              <Text
                marginTop={30 * scaleW}
                font="montserrat-bold"
                marginBottom={9 * scaleH}
                color={Colors.text}
                center
                underline
              >
                {t('contact.here')}
              </Text>
            </TouchableOpacity>
          </HStack>
        </Box>
      </VStack>
      <ModalDeleteAccount
        t={t}
        open={openModalDeleteAccount}
        onClose={() => setOpenModalDeleteAccount(false)}
        onOk={deleteAccount}
      />
    </SafeAreaViewCustom>
  )
}
