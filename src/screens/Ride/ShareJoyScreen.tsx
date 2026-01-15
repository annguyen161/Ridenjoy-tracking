import React, { useEffect, useState, useCallback, useRef } from 'react'
import {
  Keyboard,
  Platform,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native'
import {
  Box,
  Center,
  HStack,
  TextArea,
  VStack,
  Flex,
  Image,
  CloseIcon,
  FormControl,
  Avatar,
  Checkbox,
} from 'native-base'
import { useTranslation } from 'react-i18next'
import { StackNavigationProp } from '@react-navigation/stack'
import {
  RootStackParamList,
  RootStackScreenProps,
} from '../../../@types/navigation'
import {
  SafeAreaViewCustom,
  ScrollView,
  Text,
  Button,
  SelectCustom,
} from '../../components'
import { Colors } from '../../theme/Variables'
import {
  ClearCircleIcon,
  GoBack,
  LocationIcon,
  Next,
  PlusIcon,
} from '../../theme/svgs'
import {
  height_screen,
  scaleH,
  scaleW,
  width_screen,
} from '../../ultis/Dimensions'
import { OptionCameraSheet } from '../Profile/components/OptionCameraSheet'
import { launchCamera, launchImageLibrary } from 'react-native-image-picker'
import { PERMISSIONS, RESULTS, request } from 'react-native-permissions'
import {
  showSuccessToast,
  showToastError,
  showToastInfo,
} from '../../ultis/toastUtil'
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'
import { Controller, useForm } from 'react-hook-form'
import {
  ListHashtagType,
  useShareMomentMutation,
  ListNearbyPeopleType,
} from '../../services/modules/moment'
import MapView, { Marker, UrlTile } from 'react-native-maps'
import { linkMapOfOneMap } from '../../ultis/constantUtil'
import Geolocation from 'react-native-geolocation-service'
import { useUpdateMyPostMutation } from '../../services/modules/profile'
import { mobilityModeArr } from '../../ultis/Array'
import ImageResizer from '@bam.tech/react-native-image-resizer'
import { formatTimeToNumber } from '../../ultis/DateUtils'

export type HeadShareJoyProps = {
  navigation: StackNavigationProp<RootStackParamList, 'ShareJoy', undefined>
  t: Function
  submitMoment: () => void
}

export type FileProps = {
  fileName?: string
  type?: string
  uri?: string
  name?: string
}

const HeaderShareJoy = ({ navigation, t, submitMoment }: HeadShareJoyProps) => {
  return (
    <HStack mt="5" px="2.5" justifyContent="space-between" alignItems="center">
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <HStack space="2.5" alignItems="center">
          <GoBack />
          <Text font="montserrat-bold" size={24} color={Colors.text}>
            {t('button.back')}
          </Text>
        </HStack>
      </TouchableOpacity>
      <Button
        onPress={submitMoment}
        colorTitle={Colors.text}
        title={t('button.ok')}
        customContainer={{
          backgroundColor: Colors.yellow1000,
          borderRadius: 20 * scaleW,
        }}
        width={80 * scaleW}
        height={40 * scaleH}
        titleSize={16}
      />
    </HStack>
  )
}

const ShareJoyScreen = ({
  navigation,
  route,
}: RootStackScreenProps<'ShareJoy'>) => {
  const { t } = useTranslation()
  const [optionCamera, setOptionCamera] = useState<boolean>(false)
  const [listFileImage, setListFileImage] = useState<FileProps[]>(
    route?.params?.images || []
  )
  const [empty, setEmpty] = useState<{
    image: boolean
    mode: boolean
  }>({
    image: false,
    mode: false,
  })
  const [selectLocationJoy, setSelectLocationJoy] = useState<
    [number, number] | null
  >(route?.params?.selectLocationJoy || null)
  const [hashtags, setHashtags] = useState<ListHashtagType | undefined>(
    route?.params?.listHashtag || []
  )
  const [people, setPeople] = useState<ListNearbyPeopleType>(
    route?.params?.listTagPeople || []
  )
  const [nameLocation, setNameLocation] = useState<string>(
    route?.params?.nameLocation || ''
  )
  const [removeImage, setRemoveImage] = useState<(string | undefined)[]>([])
  const [loading, setLoading] = useState<boolean>(false)
  const [showLocation, setShowLocation] = useState<boolean>(
    Boolean(route?.params?.is_show_location) || false
  )
  const [mobilityMode, setMobilityMode] = useState<string>(
    route?.params?.mode ?? ''
  )
  const [shareMoment, shareMomentResult] = useShareMomentMutation()
  const [updateMoment, updateMomentResult] = useUpdateMyPostMutation()
  const schema = yup.object().shape({
    title: yup.string().required('shareJoy.requiredContent'),
  })
  const location = useRef<{ longitude: number; latitude: number }>(null)
  const {
    control,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm({
    resolver: yupResolver(schema),
  })

  useEffect(() => {
    if (shareMomentResult.isSuccess) {
      showSuccessToast({
        title: t('toast.success'),
        message: t('shareJoy.sharePostSuccess'),
      })
      navigation.goBack()
    }
    if (shareMomentResult.isError) {
      showToastError({
        title: t('toast.failed'),
        message: t('shareJoy.sharePostFailed'),
      })
    }
  }, [shareMomentResult])

  useEffect(() => {
    if (updateMomentResult.isSuccess) {
      showSuccessToast({
        title: t('toast.success'),
        message: t('shareJoy.updatePostSuccess'),
      })
      navigation.goBack()
    }
    if (updateMomentResult.isError) {
      showToastError({
        title: t('toast.failed'),
        message: t('shareJoy.updatePostFailed'),
      })
    }
  }, [updateMomentResult])

  useEffect(() => {
    if (!route?.params?.location) {
      setLoading(true)
      Geolocation.getCurrentPosition(
        (position) => {
          setLoading(false)
          location.current = {
            longitude: position.coords.longitude,
            latitude: position.coords.latitude,
          }
        },
        () => {
          showToastError({
            title: t('toast.failed'),
            message: t('error.errorGetLocation'),
          })
        },
        {
          enableHighAccuracy: true,
          distanceFilter: 5,
        }
      )
    }
    route?.params?.title && setValue('title', route?.params?.title)
  }, [route?.params])

  const handleImageResize = (uri: string) => {
    ImageResizer.createResizedImage(uri, 1024, 1024, 'JPEG', 80)
      .then((response) => {
        setListFileImage((prev) => [...prev, response])
      })
      .catch((error) => {
        showToastError({
          title: t('toast.failed'),
          message: t('profileSetting.errorGetImage'),
        })
      })
  }

  const chooseCamera = () => {
    launchCamera(
      {
        includeBase64: false,
        mediaType: 'photo',
        quality: 0.8,
      },
      (res) => {
        if (res?.errorCode) {
          showToastError({
            title: t('toast.failed'),
            message: t('profileSetting.errorGetImage'),
          })
        } else if (res?.assets) {
          let asset = res.assets[0]
          const imageSizeInMB = asset.fileSize
            ? asset.fileSize / (1024 * 1024)
            : 0

          if (imageSizeInMB > 2) {
            if (asset.uri) {
              ImageResizer.createResizedImage(asset.uri, 1024, 1024, 'JPEG', 80)
                .then((response) => {
                  setListFileImage((prev) => [...prev, response])
                })
                .catch((error) => {
                  showToastError({
                    title: t('toast.failed'),
                    message: t('profileSetting.errorGetImage'),
                  })
                })
            } else {
              showToastError({
                title: t('toast.failed'),
                message: t('profileSetting.errorGetImage'),
              })
            }
          } else {
            setListFileImage((prev) => [...prev, asset])
          }
        }
      }
    )
  }

  const chooseFile = () => {
    const options = {
      mediaType: 'photo',
      storageOptions: {
        skipBackup: true,
        path: 'images',
      },
      selectionLimit: 3 - listFileImage?.length,
    }
    launchImageLibrary(options, (res) => {
      if (res?.errorCode) {
        showToastError({
          title: t('toast.failed'),
          message: t('profileSetting.errorGetImage'),
        })
      } else if (res?.assets) {
        let assets = res?.assets
        if (res?.assets?.length + listFileImage?.length > 3) {
          showToastInfo({
            title: t('toast.info'),
            message: t('shareJoy.maxImage'),
          })
          assets.splice(3 - listFileImage?.length)
        }

        res?.assets.forEach((item: any) => {
          const imageSizeInMB = item.fileSize / (1024 * 1024)
          if (imageSizeInMB > 2) {
            handleImageResize(item.uri)
          } else {
            setListFileImage((prev) => [...prev, item])
          }
        })
      }
      setOptionCamera(false)
    })
  }

  const handleCamera = useCallback(() => {
    request(
      Platform.OS === 'ios'
        ? PERMISSIONS.IOS.CAMERA
        : PERMISSIONS.ANDROID.CAMERA
    ).then((result) => {
      switch (result) {
        case RESULTS.UNAVAILABLE:
          setOptionCamera(false)
          showToastError({
            title: t('toast.failed'),
            message: t('profileSetting.cameraUnvailable'),
          })
          break
        case RESULTS.GRANTED:
          chooseCamera()
          break
        default:
          setOptionCamera(false)
          showToastError({
            title: t('toast.failed'),
            message: t('profileSetting.cameraDenied'),
          })
          break
      }
    })
  }, [])

  const onSubmit = (data: any) => {
    Keyboard.dismiss()

    if (listFileImage?.length === 0 || !Boolean(mobilityMode)) {
      setEmpty({
        image: listFileImage?.length === 0,
        mode: !Boolean(mobilityMode),
      })
    } else {
      setEmpty({
        image: false,
        mode: false,
      })
      const formData = new FormData()
      formData.append('title', data.title)
      formData.append('short_description', data.title)
      formData.append('mode', mobilityMode)
      formData.append('is_show_location', showLocation ? 1 : 0)
      if (route?.params?.routeMap?.uriMap) {
        formData.append('distance', route?.params?.routeMap?.distance)
        formData.append(
          'time',
          formatTimeToNumber(route?.params?.routeMap?.time)
        )
        formData.append('image_route', {
          fileName: 'image_route',
          uri: route?.params?.routeMap?.uriMap,
          name: 'image_route',
          type: 'image/jpg',
        })
      }
      if (route?.params?.id) {
        listFileImage?.length > 0 &&
          listFileImage
            ?.filter((item) => !item?.uri?.includes('http'))
            .forEach((image: FileProps, index: number) => {
              formData.append(`images[${index}]`, {
                ...image,
                fileName: image?.name,
                uri: image?.uri,
                name: 'image_moment',
                type: 'image/jpg',
              })
            })
        removeImage?.forEach((item, index) =>
          formData.append(`remove_image[${index}]`, item)
        )
        formData.append('_method', 'PUT')
        formData.append('id', route?.params?.id)
      } else {
        listFileImage?.length > 0 &&
          listFileImage
            ?.filter?.((item) => item?.type !== 'imageRoute')
            ?.forEach(async (image: FileProps, index: number) => {
              formData.append(`images[${index}]`, {
                ...image,
                fileName: image?.name,
                uri: image?.uri,
                name: 'image_moment',
                type: 'image/jpg',
              })
            })
      }

      Number(hashtags?.length) > 0 &&
        hashtags?.forEach((item, index) => {
          formData.append(`tags[${index}]`, item?.label)
        })
      Number(people?.length) > 0 &&
        people?.forEach((item, index) => {
          formData.append(`tag[${index}]`, item?.id)
        })
      if (selectLocationJoy?.length === 2) {
        formData.append('longitude', selectLocationJoy?.[0])
        formData.append('latitude', selectLocationJoy?.[1])
        formData.append('name_check_in_location', nameLocation)
      }

      route?.params?.id ? updateMoment(formData) : shareMoment(formData)
    }
  }

  return (
    <SafeAreaViewCustom styleView={{ backgroundColor: Colors.white }}>
      {(shareMomentResult.isLoading ||
        updateMomentResult.isLoading ||
        loading) && (
        <Center
          w="100%"
          h={height_screen}
          position="absolute"
          bgColor={Colors.bgSpinnerLight}
          zIndex={1}
        >
          <ActivityIndicator size="large" color={Colors.text} />
        </Center>
      )}
      <HeaderShareJoy
        navigation={navigation}
        t={t}
        submitMoment={handleSubmit(onSubmit)}
      />
      <ScrollView>
        <Box h={100 * scaleH}>
          <Controller
            name={'title'}
            render={({ field: { onChange, value } }) => (
              <FormControl>
                <TextArea
                  autoCompleteType={''}
                  placeholder={t('shareJoy.shareYourJoyWithTheWorld')}
                  borderWidth={1}
                  fontFamily="Montserrat-Medium"
                  fontSize={16}
                  mt="2.5"
                  px="0"
                  bgColor="transparent"
                  h="auto"
                  maxH={180 * scaleH}
                  value={value}
                  onChangeText={onChange}
                  maxLength={50}
                  borderRadius={0}
                  borderColor={Colors.greyBorder}
                  focusOutlineColor={Colors.greyBorder}
                  paddingLeft={8 * scaleW}
                  paddingRight={8 * scaleW}
                  paddingBottom={16 * scaleH}
                  defaultValue={route?.params?.title}
                />
              </FormControl>
            )}
            control={control}
          />
          {errors.title && (
            <Text size={14} color="red" marginTop={8 * scaleH}>
              {t(errors.title.message as any)}
            </Text>
          )}
        </Box>
        {/* <Box h={190 * scaleH}>
          <Controller
            name={'content'}
            render={({ field: { onChange, value } }) => (
              <FormControl>
                <TextArea
                  autoCompleteType={''}
                  placeholder={t('shareJoy.addYourDescription')}
                  borderWidth={1}
                  fontFamily="Montserrat-Medium"
                  fontSize={16}
                  mt="2.5"
                  px="0"
                  bgColor="transparent"
                  h={140 * scaleH}
                  value={value}
                  onChangeText={onChange}
                  maxLength={140}
                  borderRadius={0}
                  borderColor={Colors.greyBorder}
                  focusOutlineColor={Colors.greyBorder}
                  paddingLeft={8 * scaleW}
                  paddingRight={8 * scaleW}
                  paddingBottom={16 * scaleH}
                  defaultValue={route?.params?.content}
                />
              </FormControl>
            )}
            control={control}
          />
          {errors.content && (
            <Text size={14} color="red" marginTop={8 * scaleH}>
              {t(errors.content.message as any)}
            </Text>
          )}
        </Box> */}
        <Box pb="10">
          <SelectCustom
            data={mobilityModeArr}
            placeholder="onemap.selectMobilityMode"
            setValue={setMobilityMode}
            value={mobilityMode as string}
            setError={(e) =>
              setEmpty((prev) => ({ ...prev, mode: Boolean(e) }))
            }
            error={empty?.mode ? 'shareJoy.requiredContent' : undefined}
            t={t}
            customMode={Boolean(mobilityMode)}
          />
          {errors.title && (
            <Text size={14} color="red" marginTop={8 * scaleH}>
              {t(errors.title.message as any)}
            </Text>
          )}
        </Box>
        <Flex flexWrap="wrap" direction="row" my="3">
          {listFileImage?.map((item, index) => {
            return (
              <Box mr="2" key={index}>
                <Image
                  key={index}
                  source={{ uri: item?.uri }}
                  alt={'Review'}
                  height={130 * scaleH}
                  width={120 * scaleW}
                  mb="2"
                />
                <TouchableOpacity
                  style={{ position: 'absolute', top: 4, right: 4 }}
                  onPress={() => {
                    setListFileImage(
                      listFileImage?.filter(
                        (tmpItem) => tmpItem?.uri !== item?.uri
                      )
                    )
                    if (item?.uri?.includes('http')) {
                      setRemoveImage([...removeImage, item?.uri])
                    }
                  }}
                >
                  <Box p="1" backgroundColor={Colors.black} borderRadius="full">
                    <CloseIcon color={Colors.white} size="3" />
                  </Box>
                </TouchableOpacity>
              </Box>
            )
          })}
          {listFileImage?.length !== 3 && (
            <TouchableOpacity onPress={() => setOptionCamera(true)}>
              <Center
                bgColor={Colors.grey1000}
                w={120 * scaleW}
                h={130 * scaleH}
              >
                <PlusIcon fill={Colors.bgGray} />
                <Text color={Colors.white} font="montserrat-medium" size={14}>
                  {t('shareJoy.addPhoto')} ({3 - listFileImage?.length}/3)
                </Text>
              </Center>
            </TouchableOpacity>
          )}
        </Flex>
        {empty?.image && listFileImage.length === 0 && (
          <Text size={14} color="red">
            {t('shareJoy.requiredImage')}
          </Text>
        )}
        <VStack
          mt="20"
          space="4"
          borderTopWidth={2}
          borderBottomWidth={2}
          borderColor={Colors.grey800}
          py="4"
        >
          {selectLocationJoy ? (
            <>
              <MapView
                mapType="none"
                style={{ height: 150, width: width_screen - 20, marginTop: 10 }}
                region={{
                  latitude: selectLocationJoy?.[1],
                  longitude: selectLocationJoy?.[0],
                  latitudeDelta: 0.005,
                  longitudeDelta: (0.005 * width_screen) / height_screen,
                }}
              >
                <UrlTile
                  urlTemplate={linkMapOfOneMap}
                  maximumZ={20}
                  minimumZ={12}
                />
                <Marker
                  coordinate={{
                    latitude: selectLocationJoy?.[1],
                    longitude: selectLocationJoy?.[0],
                  }}
                  tracksViewChanges={false}
                />
              </MapView>
              <Center position="absolute" zIndex={10} top="8" right="0.5">
                <TouchableOpacity
                  onPress={() => setSelectLocationJoy(undefined)}
                >
                  <ClearCircleIcon fill={Colors.text} />
                </TouchableOpacity>
              </Center>
            </>
          ) : (
            <TouchableOpacity
              onPress={() =>
                navigation.navigate('AddLocation', {
                  location: route?.params?.location || location?.current,
                  setSelectLocationJoy: setSelectLocationJoy,
                  setNameLocation: setNameLocation,
                })
              }
            >
              <HStack alignItems="center" justifyContent="space-between">
                <HStack alignItems="center" space="2.5">
                  <LocationIcon fill={Colors.text} width={24} height={24} />
                  <Text size={18} font="montserrat-bold" color={Colors.text}>
                    {t('shareJoy.addLocation')}
                  </Text>
                </HStack>
                <Next fill={Colors.text} />
              </HStack>
            </TouchableOpacity>
          )}
          <HStack justifyContent="space-between" alignItems="center">
            <Text font="montserrat-medium" color={Colors.text}>
              {t('addLocation.doNotShowLocation')}
            </Text>
            <Checkbox
              isChecked={showLocation}
              colorScheme="green"
              value={''}
              onChange={setShowLocation}
              aria-label="checkShowLocation"
            />
          </HStack>
          <Box h={0.5} bgColor={Colors.grey800} />
          <TouchableOpacity
            onPress={() =>
              navigation.navigate('TagPeople', {
                people,
                setPeople,
              })
            }
          >
            <HStack alignItems="center" justifyContent="space-between">
              <HStack alignItems="center" space="2.5">
                <Text
                  size={26}
                  font="montserrat-bold"
                  color={Colors[!people?.length ? 'text' : 'green1000']}
                  lineHeight={26}
                >
                  @
                </Text>
                <Text
                  size={18}
                  font="montserrat-bold"
                  color={Colors[!people?.length ? 'text' : 'green1000']}
                >
                  {t('shareJoy.tagPeople')}
                </Text>
              </HStack>
              <HStack space="1" alignItems="center">
                <Avatar.Group
                  _avatar={{
                    size: 28,
                  }}
                  max={5}
                >
                  {people?.map((item, index: number) => (
                    <Avatar
                      key={index}
                      source={{
                        uri: item?.profile_image,
                      }}
                    />
                  ))}
                </Avatar.Group>
                <Next fill={Colors.text} />
              </HStack>
            </HStack>
          </TouchableOpacity>
        </VStack>
        {hashtags?.length !== 0 && (
          <HStack mt="3" flexWrap="wrap" space="3">
            {hashtags?.map((item) => (
              <Box
                backgroundColor={Colors.grey600}
                p="2"
                borderRadius="md"
                mb="2"
              >
                <Text font="montserrat-medium">#{item?.label}</Text>
              </Box>
            ))}
          </HStack>
        )}
        <Button
          colorTitle={Colors.blue}
          title={t('shareJoy.addHashtag')}
          customContainer={{
            borderWidth: 1,
            borderColor: Colors.blue,
            borderRadius: 20 * scaleW,
            marginTop:
              route?.params?.listHashtag?.length !== 0
                ? 12 * scaleH
                : 20 * scaleH,
            marginBottom: Platform.OS === 'android' ? 20 * scaleH : 0,
          }}
          titleSize={14}
          height={40 * scaleH}
          width={140 * scaleW}
          iconLeft={
            <PlusIcon
              width={18}
              height={18}
              viewBox="0 0 32 32"
              fill={Colors.blue}
              style={{ marginLeft: 5 }}
            />
          }
          onPress={() =>
            navigation.navigate('AddLabel', {
              hashtags,
              setHashtags,
            })
          }
        />
      </ScrollView>
      <OptionCameraSheet
        chooseFile={chooseFile}
        handleCamera={handleCamera}
        title={t('profileSetting.selectFile')}
        optionCamera={optionCamera}
        setOptionCamera={setOptionCamera}
        t={t}
      />
    </SafeAreaViewCustom>
  )
}

export default ShareJoyScreen
