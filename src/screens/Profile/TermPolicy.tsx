import { SafeAreaViewCustom, ScrollView, Text } from '../../components'
import { RootStackScreenProps } from '../../../@types/navigation'
import { useTranslation } from 'react-i18next'
import { scaleW, scaleH } from '../../ultis/Dimensions'
import { VStack, Box } from 'native-base'
import { privacyPolicy } from '../../ultis/Array'
import React from 'react'
import { GoBack } from '../../theme/svgs'
import { TouchableOpacity } from 'react-native'
import { Colors } from '../../theme/Variables'
import { HeaderProfileSetting } from './components/HeaderProfileSetting'

export const TermPolicy = ({
  navigation,
}: RootStackScreenProps<'TermPolicy'>) => {
  const { t } = useTranslation()

  const H1 = ({ children }: any) => (
    <Text
      size={22}
      marginBottom={12 * scaleH}
      font="montserrat-bold"
      color={Colors.text}
    >
      {t(`termPolicy.${children}` as any)}
    </Text>
  )

  const H2 = ({ children }: any) => (
    <Text
      size={20}
      marginBottom={12 * scaleH}
      font="montserrat-bold"
      color={Colors.text}
    >
      {t(`termPolicy.${children}` as any)}
    </Text>
  )

  const H3 = ({ children }: any) => (
    <Text
      size={18}
      marginBottom={12 * scaleH}
      font="montserrat-bold"
      color={Colors.text}
    >
      {t(`termPolicy.${children}` as any)}
    </Text>
  )

  const P = ({ children }: any) => (
    <Text
      marginBottom={12 * scaleH}
      lineHeight={32 * scaleH}
      color={Colors.textGray}
    >
      {t(`termPolicy.${children}` as any)}
    </Text>
  )

  return (
    <SafeAreaViewCustom styleView={{ backgroundColor: Colors.white }}>
      <HeaderProfileSetting
        hideButton
        t={t}
        title="profile.termsAndConditions"
        onPressBack={() => navigation.goBack()}
      />

      <ScrollView backgroundColor={Colors.bgGray}>
        <VStack space="4">
          <Text font="montserrat-bold" size={25} color={Colors.text}>
            {t('profile.termsAndConditions')}
          </Text>
          <Box>
            <Text lineHeight={32 * scaleH}>{t('termPolicy.general')}</Text>
          </Box>
          {privacyPolicy.map((item, index) => (
            <Box key={index}>
              <H1>{item?.name}</H1>
              {item?.terms?.map((item, index) => (
                <React.Fragment key={index}>
                  <H2>{item?.name}</H2>
                  {item?.description && <P>{item?.description}</P>}
                  {item?.terms?.map((item, index) => (
                    <React.Fragment key={index}>
                      <H3>{item?.name}</H3>
                      <P>{item?.description}</P>
                    </React.Fragment>
                  ))}
                </React.Fragment>
              ))}
              {item?.description && <P>{item?.description}</P>}
            </Box>
          ))}
        </VStack>
      </ScrollView>
    </SafeAreaViewCustom>
  )
}
