import AsyncStorage from '@react-native-async-storage/async-storage'

export const NotificationListStorage = 'NotificationListStorage'

export type NotificationType = {
  id?: string
  type?: string
}

export const getNotificationList = async () => {
  const value = await AsyncStorage.getItem(NotificationListStorage)
  if (value !== null) {
    return JSON.parse(value) as Array<NotificationType>
  }
  return null
}

export const setNotificationList = async (value: NotificationType) => {
  const notificationStorage = await getNotificationList()
  const filterDuplicate = notificationStorage?.some(
    (item) => item.id === value.id
  )
  if (!filterDuplicate) {
    const listNoti = notificationStorage?.length
      ? [...notificationStorage, value]
      : [value]

    await AsyncStorage.setItem(
      NotificationListStorage,
      JSON.stringify(listNoti)
    )
  }
}

export const removeAllNotification = async () => {
  await AsyncStorage.removeItem(NotificationListStorage)
}

export const removeOneNotification = async (id: string) => {
  const notificationStorage = await getNotificationList()
  const filterDuplicate = notificationStorage?.filter((item) => item.id !== id)
  if (filterDuplicate) {
    await AsyncStorage.setItem(
      NotificationListStorage,
      JSON.stringify(filterDuplicate)
    )
  }
}
