import React from 'react'
import { Center, VStack } from 'native-base'
import { ActivityIndicator, RefreshControl } from 'react-native'
import { TabProps } from './Home'
import { ScrollView } from '../../../components'
import { PostHotspot } from './PostHotspot'
import { useHotspotQuery } from '../../../services/modules/discover'

export const Hotspot = ({
  onScroll,
  onScrollEnd,
  t,
  navigation,
  setSelectBottomTab,
}: { setSelectBottomTab: (value: number) => void } & TabProps) => {
  const { data: dataHotspot, isLoading , refetch} = useHotspotQuery(1)

  if (isLoading)
    return (
      <Center flex={1}>
        <ActivityIndicator size="large" />
      </Center>
    )

  return (
    <>
      <ScrollView
        onScroll={onScroll}
        scrollEventThrottle={16}
        onScrollEndDrag={onScrollEnd}
        refreshControl={<RefreshControl refreshing={isLoading} onRefresh={refetch} />}
      >
        <VStack mt="1" space="5" mb="12">
          {dataHotspot?.content?.data?.map((item, index) => (
            <PostHotspot
              key={index}
              t={t}
              dataHotspot={item}
              onPress={() => {
                setSelectBottomTab(2)
                navigation?.navigate('OneMapRide', {
                  beforeScreen: () => navigation.navigate('Home'),
                  itemFeaturedShop: {
                    ...item,
                    location: item?.location,
                  },
                })
              }}
            />
          ))}
        </VStack>
      </ScrollView>
    </>
  )
}
