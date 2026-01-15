import React, { useState } from 'react'
import { Center, VStack } from 'native-base'
import { ActivityIndicator, Pressable, RefreshControl } from 'react-native'
import { useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { PostEvent } from './PostEvent'
import { TabProps } from './Home'
import { ScrollView } from '../../../components'
import { useEventsQuery } from '../../../services/modules/discover'
import { accountSelector } from '../../../store/selector/AccountSelector'
import { ModalLoginRequired } from '../../Profile/components/ModalLoginRequired'
import { scaleH } from '../../../ultis/Dimensions'

export const Events = ({ onScroll, navigation, onScrollEnd }: TabProps) => {
  const account = useSelector(accountSelector)
  const { data: events, isLoading, refetch } = useEventsQuery(account?.loggedIn)
  const [openModalLoginRequired, setModalLoginRequired] =
    useState<boolean>(false)
  const { t } = useTranslation()

  if (isLoading)
    return (
      <Center flex={1}>
        <ActivityIndicator size="large" />
      </Center>
    )

  return (
    <ScrollView
      onScroll={onScroll}
      scrollEventThrottle={16}
      onScrollEndDrag={onScrollEnd}
      refreshControl={
        <RefreshControl refreshing={isLoading} onRefresh={refetch} />
      }
    >
      <VStack space="4" pb={70 * scaleH}>
        {events?.content?.data?.map((item) => (
          <Pressable
            key={item?.id}
            onPress={() =>
              navigation?.navigate('DetailEvent', {
                eventId: item?.id,
                isRegister: item?.is_register as 0 | 1,
              })
            }
          >
            <PostEvent
              event={item}
              navigation={navigation}
              account={account}
              setModalLoginRequired={setModalLoginRequired}
              t={t}
            />
          </Pressable>
        ))}
      </VStack>
      {openModalLoginRequired && (
        <ModalLoginRequired
          open={openModalLoginRequired}
          onClose={() => setModalLoginRequired(false)}
          t={t}
          onOk={() => {
            setModalLoginRequired(false)
            navigation?.navigate('SignIn')
          }}
        />
      )}
    </ScrollView>
  )
}
