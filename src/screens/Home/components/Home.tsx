import React, { useEffect, useState } from 'react'
import { Text } from '../../../components'
import { Center } from 'native-base'
import { PostHome } from './PostHome'
import {
  NativeScrollEvent,
  NativeSyntheticEvent,
  ActivityIndicator,
  RefreshControl,
  Alert,
  FlatList,
  StyleSheet,
} from 'react-native'
import {
  PostType,
  useLazyPostsQuery,
  usePostsQuery,
} from '../../../services/modules/discover'
import { StackNavigationProp } from '@react-navigation/stack'
import { RootStackParamList } from '../../../../@types/navigation'
import {
  getChallengesRide,
  getRideProcess,
  removeTimeRide,
} from '../../../ultis/LocalStorageUtils'
import { DetailEventType, SaveRideProcessType } from '../../../../@types/type'
import { Colors } from '../../../theme/Variables'
import { scaleH } from '../../../ultis/Dimensions'

export type TabProps = {
  onScroll: (event: NativeSyntheticEvent<NativeScrollEvent>) => void
  onScrollEnd: (event: NativeSyntheticEvent<NativeScrollEvent>) => void
  t: Function
  navigation?: StackNavigationProp<RootStackParamList, 'Home', undefined>
}

export enum TypeComment {
  Popular,
  Lastest,
}

export enum TypeProgressEvent {
  End,
  Continue,
}

export const Home = ({
  onScroll,
  t,
  onScrollEnd,
  navigation,
  setSelectBottomTab,
}: { setSelectBottomTab: (value: number) => void } & TabProps) => {
  const {
    data: dataPost,
    isFetching,
    refetch,
  } = usePostsQuery({ offset: 1, limit: 5 })
  const [triggerPost, resultPost] = useLazyPostsQuery()
  const [listPost, setListPost] = useState<PostType[]>([])

  useEffect(() => {
    const showPopUpForgetEndRide = async () => {
      const progressEventRaw = await getChallengesRide()
      const processRideRaw = await getRideProcess()
      const progressEvent = JSON.parse(progressEventRaw as string)
      const processRide = JSON.parse(processRideRaw as string)

      const handleProgress = async (typeProgress: TypeProgressEvent) => {
        navigation?.navigate('CollectPoint', {
          detailEvent: progressEvent?.detailEvent as DetailEventType,
          leaderBoardId: progressEvent?.leader_board_id,
          joyPoint: progressEvent?.joy_point,
          pointCollected: progressEvent?.point_collected,
          pointNotCollected: progressEvent?.point_not_collected,
          dataSaveProcess: {
            time: progressEvent?.time,
            distance: progressEvent?.distance,
            mode: progressEvent?.mode,
            routePassed: progressEvent?.routePassed,
          },
          typeProgress,
        })
      }

      const handleRideProcess = async ({
        typeProcess,
        process,
      }: {
        typeProcess: TypeProgressEvent
        process: SaveRideProcessType
      }) => {
        setSelectBottomTab(2)
        navigation?.navigate('OneMapRide', {
          beforeScreen: () => navigation.navigate('Home'),
          rideProcess: process,
          typeProgress: typeProcess,
        })
      }

      if (progressEventRaw) {
        Alert.alert(
          t('home.youHaveIncompleteRide'),
          t('home.wouldYouLikeToContinueOrEnd'),
          [
            {
              text: t('home.end'),
              onPress: async () => await handleProgress(TypeProgressEvent.End),
              style: 'cancel',
            },
            {
              text: t('home.continue'),
              onPress: async () =>
                await handleProgress(TypeProgressEvent.Continue),
            },
          ]
        )
      }

      if (processRideRaw) {
        Alert.alert(
          t('home.youHaveIncompleteRide'),
          t('home.wouldYouLikeToContinueOrEnd'),
          [
            {
              text: t('home.end'),
              onPress: async () => {
                await handleRideProcess({
                  process: processRide,
                  typeProcess: TypeProgressEvent.End,
                })
              },
              style: 'cancel',
            },
            {
              text: t('home.continue'),
              onPress: async () => {
                await removeTimeRide()
                await handleRideProcess({
                  process: processRide,
                  typeProcess: TypeProgressEvent.Continue,
                })
              },
            },
          ]
        )
      }
    }

    showPopUpForgetEndRide()
    handleRefresh()
  }, [])

  useEffect(() => {
    setListPost(dataPost?.content?.data as PostType[])
  }, [isFetching])

  const handleRefresh = () => {
    refetch()
  }

  return (
    <FlatList
      data={listPost}
      onScroll={onScroll}
      onScrollEndDrag={onScrollEnd}
      scrollEventThrottle={16}
      onEndReachedThreshold={0.3}
      showsVerticalScrollIndicator={false}
      refreshControl={
        <RefreshControl refreshing={isFetching} onRefresh={handleRefresh} />
      }
      keyExtractor={(item) => item?.id}
      renderItem={(record) => (
        <PostHome post={record?.item} t={t} navigation={navigation} />
      )}
      contentContainerStyle={styles.containerPost}
      ListEmptyComponent={
        <Center pt="25">
          <Text color={Colors.text}>{t('home.emptyPostHome')}</Text>
        </Center>
      }
      ListFooterComponent={
        resultPost?.isFetching ? (
          <Center>
            <ActivityIndicator size="large" color={Colors.text} />
          </Center>
        ) : null
      }
      onEndReached={async () => {
        if (
          listPost?.length % 5 === 0 &&
          listPost?.length &&
          !resultPost?.isFetching
        ) {
          const result = await triggerPost({
            offset: resultPost?.data?.content?.current_page
              ? Number(resultPost?.data?.content?.current_page) + 1
              : 2,
            limit: 5,
          }).unwrap()
          result?.content &&
            setListPost((prev) => [...prev, ...result?.content?.data])
        }
      }}
    />
  )
}

const styles = StyleSheet.create({
  containerPost: {
    paddingTop: 0.5,
    paddingHorizontal: 16 * scaleH,
    gap: 20 * scaleH,
    paddingBottom: 50 * scaleH,
  },
})
