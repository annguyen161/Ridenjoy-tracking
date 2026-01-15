import React, { Dispatch, SetStateAction } from 'react'
import { ActivityIndicator, Image, TouchableOpacity } from 'react-native'
import { Center, ScrollView } from 'native-base'
import { HomeTab } from '../../../ultis/Array'
import { Colors } from '../../../theme/Variables'
import { Text } from '../../../components'
import { useBannerHomeQuery } from '../../../services/modules/discover'
import { scaleH, scaleW, width_screen } from '../../../ultis/Dimensions'

export type HomeTabSlideProps = {
  t: Function
  selectTab: string
  setSelectTab: (tab: string) => void
}

export const HomeTabSlide = ({
  selectTab,
  setSelectTab,
  t,
}: HomeTabSlideProps) => {
  const { data: dataBannerHome, isFetching } = useBannerHomeQuery()
  return (
    <Center>
      {isFetching ? (
        <Center width="100%" height={180 * scaleH}>
          <ActivityIndicator size="large" />
        </Center>
      ) : (
        <Image
          source={{ uri: dataBannerHome?.content?.banner_image }}
          style={{ width: '100%', height: 180 * scaleH }}
        />
      )}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: 18 * scaleW,
          justifyContent: 'space-between',
          width: width_screen,
        }}
        style={{
          flexGrow: 0,
          bottom: 0,
          width: width_screen,
        }}
        py="2.5"
      >
        {HomeTab?.map((item) => (
          <TouchableOpacity
            key={item?.title}
            onPress={() => setSelectTab(item?.title)}
          >
            <Center>
              <Center
                bgColor={
                  selectTab === item?.title ? Colors.grayBgBottom : Colors.white
                }
                w={60}
                h={60}
                borderRadius="full"
                borderWidth={1}
                borderColor={Colors.grayBgBottom}
              >
                <item.icon width={32 * scaleW} height={32 * scaleH} />
              </Center>
              <Text
                size={18}
                font={selectTab === item?.title ? 'bold' : ''}
                color={Colors.text}
                lineHeight={18 * 1.7}
              >
                {t(item?.title)}
              </Text>
            </Center>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </Center>
  )
}
