import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native'
import { Box, HStack, Skeleton, VStack } from 'native-base'
import { useTranslation } from 'react-i18next'
import Accordion from 'react-native-collapsible/Accordion'
import { useDispatch, useSelector } from 'react-redux'
import { Button, SafeAreaViewCustom, ScrollView, Text } from '../../components'
import { Colors } from '../../theme/Variables'
import { GoBack, PlusIcon, MinusIcon } from '../../theme/svgs'
import { RootStackScreenProps } from '../../../@types/navigation'
import { scaleH, scaleW, width_screen } from '../../ultis/Dimensions'
import { useDetailProductQuery } from '../../services/modules/product'
import { addToCart } from '../../store/cart'
import { FeaturedProductType, VariationType } from '../../../@types/type'
import { showSuccessToast, showToastInfo } from '../../ultis/toastUtil'
import { cartSelector } from '../../store/selector/CartSelector'

type HeaderDetailProductProps = {
  t: Function
  onPressBack: () => void
}

const HeaderDetailProduct = ({ t, onPressBack }: HeaderDetailProductProps) => {
  return (
    <HStack borderBottomWidth={1} borderColor={Colors.grey800}>
      <TouchableOpacity onPress={onPressBack} style={{ width: 150 * scaleW }}>
        <HStack p="4" alignItems="center" space="4">
          <GoBack />
          <Text size={22} font="montserrat-bold" color={Colors.text}>
            {t('enjoy.jShop')}
          </Text>
        </HStack>
      </TouchableOpacity>
    </HStack>
  )
}

const DetailProductScreen = ({
  route,
  navigation,
}: RootStackScreenProps<'DetailProduct'>) => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { data: dataDetailProduct, isLoading } = useDetailProductQuery(
    route?.params?.productId
  )
  const [activeIndex, setActiveIndex] = useState<number>(0)
  const [showProductDetail, setShowProductDetail] = useState<number[]>([])
  const [quantity, setQuantity] = useState<number>(1)
  const [selectedAttribute, setSelectedAttribute] = useState<VariationType[]>(
    []
  )
  const checkScrollEnd = useRef<boolean>(false)
  const productInCart = useSelector(cartSelector)?.productInCart
  const productQuantityInCart = useMemo(() => {
    return (
      productInCart?.find((item) => item?.id === dataDetailProduct?.content?.id)
        ?.quantity || 0
    )
  }, [productInCart, dataDetailProduct])
  const enablePress = useMemo(() => {
    return dataDetailProduct?.content?.attributes?.length
      ? selectedAttribute?.length ===
          dataDetailProduct?.content?.attributes?.length &&
          dataDetailProduct?.content?.total_stock
      : dataDetailProduct?.content?.total_stock
  }, [dataDetailProduct, selectedAttribute])

  useEffect(() => {
    if (checkScrollEnd.current) {
      checkScrollEnd.current = false
    }
  }, [activeIndex])

  const handleAddToCart = useCallback(() => {
    if (
      quantity + productQuantityInCart <=
        Number(dataDetailProduct?.content?.maximum_order_quantity) &&
      quantity + productQuantityInCart <=
        Number(dataDetailProduct?.content?.total_stock)
    ) {
      dispatch(
        addToCart({
          ...(dataDetailProduct?.content as FeaturedProductType),
          quantity,
          variation: selectedAttribute,
          tempId: '',
        })
      )
      showSuccessToast({
        title: t('toast.success'),
        message: t('success.addToCartSuccess'),
      })
      setQuantity(1)
      navigation.navigate('MyCart')
    } else {
      showToastInfo({
        title: t('toast.info'),
        message: t('info.infoFullSelection', {
          productName: dataDetailProduct?.content?.name,
        }),
      })
    }
  }, [quantity, productQuantityInCart, dataDetailProduct, selectedAttribute])

  const handleBuyNow = useCallback(() => {
    navigation.navigate('Checkout', {
      cart: [
        {
          ...dataDetailProduct?.content,
          quantity: quantity,
          variation: selectedAttribute,
        },
      ],
      fromCart: false,
    })
    setQuantity(1)
  }, [dataDetailProduct, quantity, selectedAttribute])

  return (
    <SafeAreaViewCustom styleView={{ backgroundColor: Colors.white }}>
      <HeaderDetailProduct t={t} onPressBack={navigation.goBack} />
      <ScrollView px="0">
        <VStack space="5">
          <ScrollView
            px="0"
            horizontal
            showsHorizontalScrollIndicator={false}
            pagingEnabled
            scrollEventThrottle={16}
            onScroll={(e) => {
              if (checkScrollEnd.current) {
                setActiveIndex(
                  Number(
                    (e?.nativeEvent?.contentOffset?.x / width_screen).toFixed(0)
                  )
                )
              }
            }}
            onScrollEndDrag={() => {
              checkScrollEnd.current = true
            }}
          >
            <HStack>
              {isLoading ? (
                <Skeleton w={width_screen} h={300 * scaleH} borderRadius={0} />
              ) : (
                dataDetailProduct?.content?.images?.map((item, index) => (
                  <Image
                    key={index}
                    source={{ uri: item }}
                    style={{ height: 300 * scaleH, width: width_screen }}
                  />
                ))
              )}
            </HStack>
          </ScrollView>
          <HStack justifyContent="center" alignItems="center">
            <HStack bgColor={Colors.inactiveDot} borderRadius={20}>
              {dataDetailProduct?.content?.images?.map((_, index) => (
                <Box
                  key={index}
                  bgColor={
                    Colors[index === activeIndex ? 'green1000' : 'inactiveDot']
                  }
                  w="7"
                  h="1.5"
                  borderRadius="full"
                />
              ))}
            </HStack>
          </HStack>
          <HStack px="5" justifyContent="space-between">
            {isLoading ? (
              <Skeleton
                w={150 * scaleW}
                h={24 * scaleH}
                borderRadius={20 * scaleH}
              />
            ) : (
              <Text
                size={20}
                font="montserrat-bold"
                color={Colors.text}
                maxWidth={250 * scaleW}
                numberOfLines={2}
              >
                {dataDetailProduct?.content?.name}
              </Text>
            )}
            {isLoading ? (
              <Skeleton
                w={100 * scaleW}
                h={24 * scaleH}
                borderRadius={20 * scaleH}
              />
            ) : (
              <Text size={18} font="montserrat-medium" color={Colors.red1000}>
                {t('enjoy.currency', {
                  price: dataDetailProduct?.content?.price,
                })}
              </Text>
            )}
          </HStack>
          <VStack space="2.5" px="5">
            {dataDetailProduct?.content?.attributes?.map((item, index) => (
              <VStack key={index} space="2.5">
                <Text size={20} font="montserrat-medium" color={Colors.text}>
                  {item?.name}:
                </Text>
                <View style={styles.attributes}>
                  {item?.items?.map((record, recordIndex) => (
                    <TouchableOpacity
                      key={recordIndex}
                      style={[
                        styles.buttonAttribute,
                        {
                          backgroundColor: Boolean(
                            selectedAttribute?.find(
                              (attributes) =>
                                record?.id === attributes?.selected_item?.id
                            )
                          )
                            ? Colors.green1000
                            : Colors.white,
                        },
                      ]}
                      onPress={() =>
                        setSelectedAttribute((prev) => {
                          if (
                            selectedAttribute?.find(
                              (attributes) => item?.id === attributes?.id
                            ) ///if user selected attributes
                          ) {
                            return Boolean(
                              selectedAttribute?.find(
                                (attributes) =>
                                  record?.id === attributes?.selected_item?.id
                              ) ///find the value of attributes existed
                            )
                              ? prev?.filter(
                                  (item) =>
                                    item?.selected_item?.id !== record?.id
                                )
                              : prev?.map((attributes) =>
                                  item?.id === attributes?.id
                                    ? { ...attributes, selected_item: record }
                                    : attributes
                                )
                          } else {
                            return [
                              ...prev,
                              {
                                id: item?.id,
                                name: item?.name,
                                selected_item: record,
                              },
                            ]
                          }
                        })
                      }
                    >
                      <Text
                        font="montserrat-medium"
                        color={
                          Colors[
                            Boolean(
                              selectedAttribute?.find(
                                (attributes) =>
                                  record?.id === attributes?.selected_item?.id
                              )
                            )
                              ? 'white'
                              : 'text'
                          ]
                        }
                      >
                        {record?.value}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </VStack>
            ))}
          </VStack>
          <Accordion
            sections={[
              {
                title: t('enjoy.productDetail'),
                content: dataDetailProduct?.content?.description,
              },
            ]}
            activeSections={showProductDetail}
            renderHeader={(section) => (
              <HStack p="5" alignItems="center" justifyContent="space-between">
                <Text size={18} font="montserrat-medium" color={Colors.text}>
                  {section?.title}
                </Text>
                <GoBack
                  transform={[
                    { rotate: showProductDetail?.length ? '90deg' : '270deg' },
                  ]}
                />
              </HStack>
            )}
            renderContent={(section) => (
              <Box px="5" pb="5">
                <Text font="montserrat-medium" color={Colors.textGrey}>
                  {section?.content}
                </Text>
              </Box>
            )}
            onChange={setShowProductDetail}
            containerStyle={{
              borderBottomWidth: 1,
              borderTopWidth: 1,
              borderColor: Colors.grey800,
            }}
            underlayColor="transparent"
          />
          <HStack px="5" alignItems="center" justifyContent="space-between">
            <Text size={18} font="montserrat-medium" color={Colors.text}>
              {t('challengeForm.quantity')}
            </Text>
            <HStack space="5" alignItems="center">
              <TouchableOpacity
                disabled={quantity <= 1}
                style={styles.buttonQuantity}
                onPress={() => setQuantity((prev) => prev - 1)}
              >
                <MinusIcon stroke={Colors.grey200} />
              </TouchableOpacity>
              <Text
                size={20}
                font="montserrat-medium"
                style={{ width: 30 * scaleW }}
                center
                color={Colors.text}
              >
                {quantity}
              </Text>
              <TouchableOpacity
                style={styles.buttonQuantity}
                onPress={() =>
                  quantity <
                    Number(
                      dataDetailProduct?.content?.maximum_order_quantity
                    ) &&
                  quantity < Number(dataDetailProduct?.content?.total_stock)
                    ? setQuantity((prev) => prev + 1)
                    : showToastInfo({
                        title: t('toast.info'),
                        message: t('info.infoFullSelection', {
                          productName: dataDetailProduct?.content?.name,
                        }),
                      })
                }
              >
                <PlusIcon
                  viewBox="0 0 24 24"
                  width={22 * scaleH}
                  height={22 * scaleH}
                  fill={Colors.grey200}
                />
              </TouchableOpacity>
            </HStack>
          </HStack>
          {!isLoading && (
            <HStack px="5" justifyContent="space-between" pb={30 * scaleH}>
              <Button
                disabled={!Boolean(enablePress)}
                title={t('button.buyNow')}
                width={180 * scaleW}
                height={58 * scaleH}
                colorTitle={Colors.white}
                customContainer={{
                  backgroundColor:
                    Colors[enablePress ? 'green1000' : 'grey800'],
                  borderRadius: 10 * scaleH,
                }}
                onPress={handleBuyNow}
              />
              <Button
                disabled={!Boolean(enablePress)}
                title={t('button.addToCart')}
                width={180 * scaleW}
                height={58 * scaleH}
                colorTitle={Colors[enablePress ? 'green1000' : 'white']}
                customContainer={{
                  backgroundColor: Colors[enablePress ? 'green100' : 'grey800'],
                  borderRadius: 10 * scaleH,
                }}
                onPress={handleAddToCart}
              />
            </HStack>
          )}
        </VStack>
      </ScrollView>
    </SafeAreaViewCustom>
  )
}

export default DetailProductScreen

const styles = StyleSheet.create({
  buttonQuantity: {
    padding: 16 * scaleH,
    backgroundColor: Colors.bgGray,
    borderRadius: 20 * scaleH,
  },
  attributes: {
    flexWrap: 'wrap',
    flexDirection: 'row',
    rowGap: 16 * scaleH,
    columnGap: 16 * scaleH,
  },
  buttonAttribute: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16 * scaleH,
    paddingVertical: 8 * scaleH,
    borderRadius: 20 * scaleH,
    borderWidth: 1,
    borderColor: Colors.grey800,
  },
})
