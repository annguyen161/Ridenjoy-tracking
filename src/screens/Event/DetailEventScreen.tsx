import React, { useState } from 'react'
import { ActivityIndicator } from 'react-native'
import { RenderHTML } from 'react-native-render-html'
import { useTranslation } from 'react-i18next'
import { Center, Pressable, VStack } from 'native-base'
import { useSelector } from 'react-redux'
import { RootStackScreenProps } from '../../../@types/navigation'
import { SafeAreaViewCustom, ScrollView, Button, Text } from '../../components'
import { Colors } from '../../theme/Variables'
import { RankingIcon } from '../../theme/svgs'
import { useDetailEventQuery } from '../../services/modules/event'
import { HeaderEvent } from './components/HeaderEvent'
import { height_screen, scaleW, width_screen } from '../../ultis/Dimensions'
import { DetailEventType } from '../../../@types/type'
import { ModalLoginRequired } from '../Profile/components/ModalLoginRequired'
import { accountSelector } from '../../store/selector/AccountSelector'

const DetailEventScreen = ({
  navigation,
  route,
}: RootStackScreenProps<'DetailEvent'>) => {
  const { t } = useTranslation()
  const { data: dataDetailEvent, isFetching } = useDetailEventQuery(
    route?.params?.eventId
  )
  const [openModalLoginRequired, setModalLoginRequired] =
    useState<boolean>(false)
  const account = useSelector(accountSelector)

  return (
    <SafeAreaViewCustom styleView={{ backgroundColor: Colors.white }}>
      <HeaderEvent t={t} onPressBack={() => navigation.goBack()} />
      {isFetching ? (
        <Center flex={1}>
          <ActivityIndicator size="large" color={Colors.text} />
        </Center>
      ) : (
        <ScrollView px="5">
          <VStack pb="20" space="2.5">
            <VStack>
              <Text size={22} font="montserrat-bold" color={Colors.text}>
                {dataDetailEvent?.content?.events_name}
              </Text>
              <Text>{dataDetailEvent?.content?.short_description}</Text>
            </VStack>
            <RenderHTML
              contentWidth={width_screen}
              source={{ html: dataDetailEvent?.content?.description as string }}
            />
          </VStack>
        </ScrollView>
      )}
      {!isFetching && (
        <Pressable
          position="absolute"
          right="4"
          top={height_screen * 0.2}
          shadow="5"
          bgColor="white"
          borderRadius="full"
          zIndex={100}
          onPress={() =>
            account?.token
              ? navigation.navigate('LeaderBoard', {
                  detailEvent: dataDetailEvent?.content as DetailEventType,
                })
              : setModalLoginRequired(true)
          }
        >
          <RankingIcon />
        </Pressable>
      )}

      {!isFetching && (
        <Center
          px={50 * scaleW}
          pb="5"
          bgColor="transparent"
          position="absolute"
          bottom="2.5"
          zIndex={200}
          w={width_screen}
        >
          <Button
            title={t('button.joinChallenge').toUpperCase()}
            colorTitle={Colors.white}
            customContainer={{
              backgroundColor: Colors.green1000,
              borderRadius: 27 * scaleW,
              shadowColor: Colors.text,
              elevation: 5,
              shadowOffset: { width: -2, height: 4 },
              shadowOpacity: 0.3,
              shadowRadius: 3,
            }}
            onPress={() =>
              account?.token
                ? navigation.navigate(
                    Boolean(route?.params?.isRegister)
                      ? 'LeaderBoard'
                      : 'JoinChallengesForm',
                    {
                      detailEvent: dataDetailEvent?.content as DetailEventType,
                    }
                  )
                : setModalLoginRequired(true)
            }
          />
        </Center>
      )}
      {openModalLoginRequired && (
        <ModalLoginRequired
          open={openModalLoginRequired}
          onClose={() => setModalLoginRequired(false)}
          t={t}
          onOk={() => {
            setModalLoginRequired(false)
            navigation.replace('SignIn')
          }}
        />
      )}
    </SafeAreaViewCustom>
  )
}

export default DetailEventScreen
