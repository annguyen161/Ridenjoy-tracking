import React from 'react'
import { useTranslation } from 'react-i18next'
import { VStack } from 'native-base'
import { useSelector } from 'react-redux'
import { RootStackScreenProps } from '../../../@types/navigation'
import { ItemProfileSetting } from './components/ItemProfileSetting'
import { SafeAreaViewCustom, ScrollView } from '../../components'
import { Colors } from '../../theme/Variables'
import { accountSelector } from '../../store/selector/AccountSelector'
import { HeaderProfileSetting } from './components/HeaderProfileSetting'
import { formatDay } from '../../ultis/formatUtils'
import { revealAvt } from '../../ultis/Array'

export enum PrivacyAvatar {
  Public = 'Default',
  Private = 'Do not reveal avatar',
}

const ProfileSettingScreen = ({
  navigation,
}: RootStackScreenProps<'ProfileSetting'>) => {
  const { t } = useTranslation()
  const account = useSelector(accountSelector)

  return (
    <SafeAreaViewCustom styleView={{ backgroundColor: Colors.white }}>
      <HeaderProfileSetting
        t={t}
        onPressBack={navigation.goBack}
        title={'profileSetting.settings'}
        hideButton
      />
      <ScrollView px="5">
        <VStack space="5" mt="5">
          <ItemProfileSetting
            t={t}
            name="photo"
            data={account?.frame || account?.profile_image}
            navigation={navigation}
          />
          <ItemProfileSetting
            name="username"
            t={t}
            data={account?.username}
            navigation={navigation}
          />
          <ItemProfileSetting
            name="gender"
            t={t}
            data={account?.gender}
            navigation={navigation}
          />
          <ItemProfileSetting
            name="date_of_birth"
            t={t}
            data={
              account?.date_of_birth ? formatDay(account?.date_of_birth) : ''
            }
            navigation={navigation}
          />
          <ItemProfileSetting
            name="email"
            t={t}
            data={account?.email}
            navigation={navigation}
          />
          <ItemProfileSetting
            name="password"
            t={t}
            data={'***'}
            navigation={navigation}
          />
          {/* <ItemProfileSetting
            name="address"
            t={t}
            data={fieldProfileSetting?.address as string}
            navigation={navigation}
          /> */}
          {/* <ItemProfileSetting
            name="privacy"
            t={t}
            data={account?.privacy}
            navigation={navigation}
          /> */}
          <ItemProfileSetting
            name="reveal_avt"
            t={t}
            data={account?.reveal_avt}
            navigation={navigation}
            content={
              (
                revealAvt?.find(
                  (item) => item?.value === account?.reveal_avt
                ) ?? revealAvt?.[0]
              )?.name
            }
          />
        </VStack>
      </ScrollView>
    </SafeAreaViewCustom>
  )
}

export default ProfileSettingScreen
