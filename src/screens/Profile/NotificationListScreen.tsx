import React, { useEffect, useState } from 'react'
import { TouchableOpacity } from 'react-native'
import { Center, HStack, Skeleton, VStack } from 'native-base'
import { useTranslation } from 'react-i18next'
import { SwipeListView } from 'react-native-swipe-list-view'
import { RootStackScreenProps } from '../../../@types/navigation'
import { SafeAreaViewCustom, ScrollView, Text } from '../../components'
import { Colors } from '../../theme/Variables'
import { HeaderProfileSetting } from './components/HeaderProfileSetting'
import { ItemNotification } from './components/ItemNotification'
import { NotificationType } from '../../../@types/type'
import { DeleteIcon } from '../../theme/svgs'
import {
  useNotificationListQuery,
  useReadNotificationMutation,
  useDeleteNotificationMutation,
} from '../../services/modules/profile'
import { useSelector } from 'react-redux'
import { accountSelector } from '../../store/selector/AccountSelector'

const NotificationListScreen = ({
  navigation,
}: RootStackScreenProps<'NotificationList'>) => {
  const { t } = useTranslation()
  const {
    data: dataNotificationList,
    isFetching,
    isSuccess,
    refetch,
  } = useNotificationListQuery(1)
  const [readNotification] = useReadNotificationMutation()
  const [deleteNotification] = useDeleteNotificationMutation()
  const account = useSelector(accountSelector)
  const [notificationList, setNotificationList] = useState<NotificationType[]>(
    []
  )

  useEffect(() => {
    refetch()
  }, [])

  useEffect(() => {
    if (isSuccess && Boolean(dataNotificationList?.content?.data?.length)) {
      setNotificationList(dataNotificationList?.content?.data)
    }
  }, [isFetching])

  return (
    <SafeAreaViewCustom styleView={{ backgroundColor: Colors.white }}>
      <HeaderProfileSetting
        t={t}
        title="home.profile"
        hideButton
        onPressBack={() => navigation.goBack()}
      />
      <ScrollView bgColor={Colors.bgGray}>
        <HStack py="5" alignItems="center" justifyContent="space-between">
          <Text size={22} font="montserrat-bold" color={Colors.text}>
            {t('profile.notification')}
          </Text>
          <TouchableOpacity
            onPress={() => {
              if (Boolean(account?.notifications_not_read_count)) {
                setNotificationList(
                  notificationList?.map((item) => ({ ...item, is_read: 1 }))
                )
                readNotification({ is_all: 1 })
              }
            }}
          >
            <Text font="montserrat-medium" color={Colors.green1000}>
              {t('notification.markAllAsRead')}
            </Text>
          </TouchableOpacity>
        </HStack>
        {isFetching ? (
          <VStack space="5" px="4" py="5" bgColor="white" borderRadius={20}>
            {Array.from({ length: 5 }).map((_, index) => (
              <Skeleton key={index} h={45} borderRadius={10} />
            ))}
          </VStack>
        ) : (
          Boolean(notificationList?.length) && (
            <VStack px="4" py="5" bgColor="white" borderRadius={20}>
              <SwipeListView
                data={notificationList}
                contentContainerStyle={{ gap: 20 }}
                renderItem={(data) => (
                  <ItemNotification
                    key={data.item?.id}
                    data={data.item as NotificationType}
                  />
                )}
                renderHiddenItem={(data) => (
                  <TouchableOpacity
                    style={{
                      height: '100%',
                      position: 'absolute',
                      right: 0,
                    }}
                    onPress={() => {
                      deleteNotification({ id: data?.item?.id })
                      setNotificationList(
                        notificationList?.filter(
                          (item) => item?.id !== data?.item?.id
                        )
                      )
                    }}
                  >
                    <Center
                      w="16"
                      h="full"
                      bgColor={Colors.pink500}
                      borderTopLeftRadius={5}
                      borderBottomLeftRadius={5}
                    >
                      <DeleteIcon />
                    </Center>
                  </TouchableOpacity>
                )}
                rightOpenValue={-65}
                disableRightSwipe={true}
                showsVerticalScrollIndicator={false}
              />
            </VStack>
          )
        )}
      </ScrollView>
    </SafeAreaViewCustom>
  )
}

export default NotificationListScreen
