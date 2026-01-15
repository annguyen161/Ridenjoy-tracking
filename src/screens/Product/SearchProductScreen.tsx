import { useEffect, useState } from 'react'
import { Keyboard, TouchableOpacity } from 'react-native'
import { useTranslation } from 'react-i18next'
import {
  Box,
  Center,
  CloseIcon,
  Flex,
  HStack,
  Input,
  Pressable,
  Skeleton,
  VStack,
} from 'native-base'
import { RootStackScreenProps } from '../../../@types/navigation'
import { SafeAreaViewCustom, ScrollView, Text } from '../../components'
import { Colors } from '../../theme/Variables'
import { GoBackFilled } from '../../theme/svgs'
import { scaleH, scaleW, width_screen } from '../../ultis/Dimensions'
import { useLazySearchProductQuery } from '../../services/modules/enjoy'
import { ItemProduct } from '../Shop/components/ItemProduct'
import { FeaturedProductType } from '../../../@types/type'

const SearchProductScreen = ({
  navigation,
}: RootStackScreenProps<'SearchProduct'>) => {
  const { t } = useTranslation()
  const [searchValue, setSearchValue] = useState<string>('')
  const [productList, setProductList] = useState<FeaturedProductType[]>([])
  const [triggerSearchProduct, searchProductResult] =
    useLazySearchProductQuery()

  useEffect(() => {
    const subscribe = setTimeout(async () => {
      if (searchValue) {
        const resultSearchProduct = await triggerSearchProduct({
          searchValue,
          offset: 1,
        }).unwrap()
        resultSearchProduct?.content &&
          setProductList(resultSearchProduct?.content)
      }
    }, 300)

    return () => {
      clearTimeout(subscribe)
    }
  }, [searchValue])

  return (
    <SafeAreaViewCustom styleView={{ backgroundColor: Colors.white }}>
      <HStack px="4" pb="3" pt="6" justifyContent="space-between">
        <Pressable
          bgColor={Colors.white}
          shadow={3}
          borderRadius={20 * scaleH}
          onPress={() => {
            Keyboard.dismiss()
            navigation.goBack()
          }}
          justifyContent="center"
          alignItems="center"
        >
          <GoBackFilled width={50 * scaleH} height={50 * scaleH} />
        </Pressable>
        <Box backgroundColor="white" shadow={3} borderRadius={20 * scaleH}>
          <Input
            borderColor="transparent"
            placeholder={t('shareJoy.searchPeople')}
            w={330 * scaleW}
            h={52 * scaleH}
            focusOutlineColor="transparent"
            backgroundColor="transparent"
            value={searchValue}
            onChangeText={setSearchValue}
            rightElement={
              searchValue ? (
                <TouchableOpacity
                  onPress={() => setSearchValue('')}
                  style={{ marginRight: 10 }}
                >
                  <CloseIcon />
                </TouchableOpacity>
              ) : undefined
            }
          />
        </Box>
      </HStack>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        scrollEventThrottle={16}
        onScroll={() => {
          Keyboard.dismiss()
        }}
      >
        {searchValue && (
          <Flex
            flexWrap="wrap"
            flexDirection="row"
            justifyContent="space-between"
            pt={2.5}
          >
            {searchProductResult?.isFetching ? (
              Array.from({ length: 6 }).map((_, index) => (
                <VStack key={index} w={width_screen / 2 - 24} space={1} pb={5}>
                  <Skeleton w="100%" h={175 * scaleH} />
                  <Skeleton w={150 * scaleW} h={20 * scaleH} />
                  <Skeleton w={150 * scaleW} h={20 * scaleH} />
                </VStack>
              ))
            ) : searchProductResult?.isError ? (
              <Center flex={1}>
                <Text font="montserrat-medium" color={Colors.textDayTime}>
                  {searchProductResult?.error?.data?.message}
                </Text>
              </Center>
            ) : (
              productList?.map((item, index) => (
                <ItemProduct
                  key={index}
                  t={t}
                  productInfo={item}
                  onPressProduct={() =>
                    navigation.navigate('DetailProduct', {
                      productId: item?.id,
                    })
                  }
                />
              ))
            )}
          </Flex>
        )}
      </ScrollView>
    </SafeAreaViewCustom>
  )
}

export default SearchProductScreen
