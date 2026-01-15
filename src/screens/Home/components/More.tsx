import React, { useCallback, useMemo } from 'react'
import BottomSheet, { BottomSheetBackdrop } from '@gorhom/bottom-sheet'
import { HStack, Center } from 'native-base'
import { Text } from '../../../components'
import { useTranslation } from 'react-i18next'
import { FlatList, TouchableOpacity } from 'react-native'
import { BottomMore } from '../../../ultis/Array'
import { Colors } from '../../../theme/Variables'
import { MenuHomeTab } from '../HomeScreen'

type BottomSheetMoreProps = {
  bottomSheetRef: React.Ref<BottomSheet>
  selectTab: (tab: string) => void
  setSelectTab: React.Dispatch<React.SetStateAction<string>>
}

interface BottomMoreItem {
  id: number
  title: string
  icon: React.ComponentType
}

const BottomSheetMore = ({
  bottomSheetRef,
  selectTab,
  setSelectTab,
}: BottomSheetMoreProps) => {
  const { t } = useTranslation()
  const closeBottomSheet = useCallback(() => {
    bottomSheetRef?.current?.close()
  }, [])

  const renderBackdrop = useCallback(
    (props: any) => (
      <BottomSheetBackdrop
        {...props}
        pressBehavior="close"
        disappearsOnIndex={-1}
        appearsOnIndex={0}
      />
    ),
    []
  )

  const handleTabPress = (tab: string) => {
    if (
      tab === MenuHomeTab.Insurance ||
      tab === MenuHomeTab.MechanicOnDemand ||
      tab === MenuHomeTab.BikeTransport
    ) {
      closeBottomSheet()
    }
    setSelectTab(tab)
  }

  return (
    <BottomSheet
      ref={bottomSheetRef}
      backdropComponent={renderBackdrop}
      snapPoints={['50%']}
      index={-1}
      enablePanDownToClose
      backgroundStyle={{ backgroundColor: 'white' }}
    >
      <Text
        size={18}
        font="bold"
        color={Colors.text}
        lineHeight={18 * 1.7}
        marginLeft={20}
      >
        {t('home.allServices')}
      </Text>
      <FlatList
        data={BottomMore}
        numColumns={3}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          justifyContent: 'center',
          alignItems: 'center',
        }}
        renderItem={({ item }: { item: BottomMoreItem }) => (
          <TouchableOpacity
            key={item.title}
            onPress={() => handleTabPress(item.title)}
            style={{
              alignItems: 'center',
              margin: 10,
              width: 100,
            }}
          >
            <Center>
              <Center
                bgColor={
                  selectTab === item.title ? Colors.grayBgBottom : Colors.white
                }
                w={60}
                h={60}
                borderRadius="full"
                borderWidth={1}
                borderColor={Colors.grayBgBottom}
                alignItems="center"
                justifyContent="center"
              >
                <item.icon />
              </Center>
              <Text
                size={18}
                font={selectTab === item?.title ? 'bold' : ''}
                color={Colors.text}
                center
              >
                {t(item?.title)}
              </Text>
            </Center>
          </TouchableOpacity>
        )}
      />
    </BottomSheet>
  )
}

export default BottomSheetMore
