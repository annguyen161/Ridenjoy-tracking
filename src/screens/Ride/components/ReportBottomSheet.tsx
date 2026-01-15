import React, { memo, useCallback, useEffect, useMemo, useState } from 'react'
import {
  BottomSheetModal,
  BottomSheetScrollView,
  BottomSheetTextInput,
} from '@gorhom/bottom-sheet'
import { Button, Text } from '../../../components'
import { Colors } from '../../../theme/Variables'
import { CloseIcon } from 'native-base'
import {
  ActivityIndicator,
  FlatList,
  Keyboard,
  Platform,
  StyleSheet,
  TouchableOpacity,
  View,
  Image,
} from 'react-native'
import { scaleH, scaleW, width_screen } from '../../../ultis/Dimensions'
import { CameraReport } from '../../../theme/svgs/CameraReport'
import {
  useLazyTitleReportQuery,
  usePostReportMutation,
} from '../../../services/modules/ride'
import { launchCamera, launchImageLibrary } from 'react-native-image-picker'
import { showSuccessToast, showToastError } from '../../../ultis/toastUtil'
import { PERMISSIONS, RESULTS, request } from 'react-native-permissions'
import { FileImageType } from '../../../../@types/type'
import { OptionCameraSheet } from '../../Profile/components/OptionCameraSheet'
import {
  NeedHelp,
  RoadAccident,
  BikeAccident,
  NoLight,
  WildLife,
  GoodMakan,
  RoadWorks,
  RoadClosed,
  Hazard,
} from '../../../theme/svgs'
import { LatLng } from 'react-native-maps'
import ImageResizer from '@bam.tech/react-native-image-resizer'
import { reportArr } from '../../../ultis/Array'

type ReportBottomSheetProps = {
  t: Function
  reportBottomSheetRef: any
  setShowReportSheet: React.Dispatch<React.SetStateAction<boolean>>
  getLocationReport: () => LatLng
}

export const renderReportIcon = (key: string, color?: string) => {
  return {
    need_help: <NeedHelp bgColor={color} />,
    road_accident: <RoadAccident bgColor={color} />,
    bike_accident: <BikeAccident bgColor={color} />,
    no_lighting: <NoLight bgColor={color} />,
    wild_life: <WildLife bgColor={color} />,
    good_makan: <GoodMakan bgColor={color} />,
    road_works: <RoadWorks bgColor={color} />,
    road_closed: <RoadClosed bgColor={color} />,
    hazard: <Hazard bgColor={color} />,
    report_map: <></>,
  }[key]
}

export const ReportBottomSheet = memo(
  ({
    t,
    reportBottomSheetRef,
    // location,
    setShowReportSheet,
    getLocationReport,
  }: ReportBottomSheetProps) => {
    const snapPoints = useMemo(() => ['75%'], [])
    const [detailReport, setDetailReport] = useState<string>('')
    const [title, setTitle] = useState<{ key_name: string; name: string }>({
      key_name: '',
      name: '',
    })
    const [optionCamera, setOptionCamera] = useState<boolean>(false)
    const [fileImage, setFileImage] = useState<FileImageType | undefined>()
    const [postReport, postReportResult] = usePostReportMutation()
    const [errorForm, setErrorForm] = useState<{
      image: string
      title: string
      description: string
    }>({ image: '', title: '', description: '' })

    const handleSheetChange = useCallback((index: number) => {
      if (!index) {
        setShowReportSheet(true)
      } else {
        setShowReportSheet(false)
      }
    }, [])

    const chooseCamera = () => {
      launchCamera(
        {
          includeBase64: false,
          mediaType: 'photo',
          quality: 1,
        },
        (res) => {
          if (res?.errorCode) {
            showToastError({
              title: t('toast.failed'),
              message: t('profileSetting.errorGetImage'),
            })
          } else if (res?.assets) {
            const width_image =
              res?.assets?.[0]?.width! > width_screen
                ? width_screen
                : res?.assets?.[0]?.width!
            ImageResizer.createResizedImage(
              res?.assets?.[0]?.uri!,
              width_image,
              width_image *
                (res?.assets?.[0]?.height! / res?.assets?.[0]?.width!),
              'JPEG',
              90,
              0,
              null,
              false,
              {
                mode: 'cover',
              }
            ).then((response) => {
              setFileImage(response)
            })
            setOptionCamera(false)
          }
        }
      )
    }

    const chooseFile = () => {
      const options: {
        mediaType: 'photo'
        storageOptions: { skipBackup: boolean; path: string }
      } = {
        mediaType: 'photo',
        storageOptions: {
          skipBackup: true,
          path: 'images',
        },
      }
      launchImageLibrary(options, (res) => {
        if (res?.errorCode) {
          showToastError({
            title: t('toast.failed'),
            message: t('profileSetting.errorGetImage'),
          })
        } else if (res?.assets) {
          const width_image =
            res?.assets?.[0]?.width! > width_screen
              ? width_screen
              : res?.assets?.[0]?.width!
          ImageResizer.createResizedImage(
            res?.assets?.[0]?.uri!,
            width_image,
            width_image *
              (res?.assets?.[0]?.height! / res?.assets?.[0]?.width!),
            'JPEG',
            90,
            0,
            null,
            false,
            {
              mode: 'cover',
            }
          ).then((response) => {
            setFileImage(response)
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

    const onSubmit = () => {
      Keyboard.dismiss()
      if (!detailReport || !fileImage?.name || !title?.key_name) {
        setErrorForm({
          image: !fileImage?.name ? 'ride.pictureRequired' : '',
          title: !title.key_name ? 'ride.titleRequired' : '',
          description: !detailReport ? 'ride.detailRequired' : '',
        })
      } else {
        const formData = new FormData()
        formData.append('key_name', title?.key_name)
        formData.append('detail', detailReport)
        formData.append('image', {
          uri: fileImage?.uri,
          type: fileImage?.type || 'image/jpeg',
          name: fileImage?.name || 'image.jpg',
        })
        formData.append('longitude', getLocationReport()?.longitude)
        formData.append('latitude', getLocationReport()?.latitude)
        postReport(formData)
      }
    }

    useEffect(() => {
      if (postReportResult.isSuccess) {
        setFileImage(undefined)
        setDetailReport('')
        setTitle({ key_name: '' })
        showSuccessToast({
          title: t('toast.success'),
          message: t('ride.reportSuccess'),
        })
        reportBottomSheetRef?.current?.close()
      }
      if (postReportResult.isError) {
        showToastError({
          title: t('toast.failed'),
          message: t('ride.reportFailed'),
        })
      }
    }, [postReportResult])

    useEffect(() => {
      const keyboardDidHideListener = Keyboard.addListener(
        'keyboardDidHide',
        () => {
          reportBottomSheetRef.current?.snapToIndex(0)
        }
      )
      return () => {
        keyboardDidHideListener.remove()
      }
    }, [])

    return (
      <>
        <BottomSheetModal
          index={0}
          ref={reportBottomSheetRef}
          snapPoints={snapPoints}
          enablePanDownToClose={false}
          handleIndicatorStyle={styles.bottomModalIndicator}
          style={styles.bottomModal}
          onChange={handleSheetChange}
        >
          <Text size={22} font="montserrat-bold" color={Colors.text}>
            {t('ride.reporting').toUpperCase()}
          </Text>
          <TouchableOpacity
            style={styles.closeIcon}
            onPress={() => {
              reportBottomSheetRef?.current?.close()
              setErrorForm({ image: '', title: '', description: '' })
            }}
          >
            <CloseIcon size={11 * scaleH} color={Colors.green900} />
          </TouchableOpacity>
          <Text
            font="montserrat-medium"
            color={Colors.descriptionReport}
            marginTop={8 * scaleH}
            style={{ paddingBottom: 8 * scaleH }}
          >
            {t('ride.descriptionReport')}
          </Text>
          <BottomSheetScrollView showsVerticalScrollIndicator={false}>
            <View style={styles.pb_4}>
              <View style={styles.boxTitle}>
                <View style={styles.hstack}>
                  <View style={styles.gap_1}>
                    <Text font="montserrat-bold" color={Colors.text} uppercase>
                      {t('ride.selectType')}
                    </Text>
                    {title?.name ? (
                      <Text font="montserrat-medium" color={Colors.text}>
                        {title?.name}
                      </Text>
                    ) : (
                      <Text font="montserrat-medium" color={Colors.grey1000}>
                        {t('ride.chooseType')}
                      </Text>
                    )}
                  </View>
                </View>
                <FlatList
                  data={reportArr}
                  renderItem={({ item }) => (
                    <TouchableOpacity
                      style={{ alignItems: 'center' }}
                      onPress={() =>
                        setTitle({ key_name: item?.key_name, name: item?.name })
                      }
                    >
                      <View
                        style={[
                          styles.center,
                          styles.boxIcon,
                          {
                            backgroundColor:
                              item?.key_name === title?.key_name
                                ? Colors.borderUploadPicture
                                : Colors.white,
                          },
                        ]}
                      >
                        <item.icon />
                      </View>
                      <Text
                        size={10}
                        color={Colors.text}
                        font="montserrat-bold"
                        style={{ marginTop: 4 * scaleH }}
                        maxWidth={80}
                        center
                      >
                        {item?.name}
                      </Text>
                    </TouchableOpacity>
                  )}
                  keyExtractor={(_, index) => index.toString()}
                  numColumns={3}
                  columnWrapperStyle={{
                    justifyContent: 'space-between',
                  }}
                  contentContainerStyle={{
                    gap: 20 * scaleH,
                    marginVertical: 10 * scaleH,
                  }}
                />
              </View>
              {errorForm?.title && !title?.key_name && (
                <Text
                  color={Colors.red1000}
                  font="montserrat-medium"
                  size={14}
                  style={{ marginTop: 4 * scaleH }}
                >
                  {t(errorForm?.title)}
                </Text>
              )}
              <View style={styles.report}>
                <Text font="montserrat-bold" color={Colors.text} uppercase>
                  {t('ride.report')}
                </Text>
                <BottomSheetTextInput
                  style={styles.bottomSheetTextInput}
                  placeholder={t('ride.fillInDetails')}
                  placeholderTextColor={Colors.grey1000}
                  onChangeText={setDetailReport}
                  maxLength={140}
                  multiline
                />
              </View>
              {errorForm?.description && !detailReport && (
                <Text
                  color={Colors.red1000}
                  font="montserrat-medium"
                  size={14}
                  style={{ marginTop: 4 * scaleH }}
                >
                  {t(errorForm?.description)}
                </Text>
              )}
              <TouchableOpacity
                disabled={!Boolean(title?.key_name)}
                style={styles.uploadPicture}
                onPress={() => setOptionCamera(true)}
              >
                {fileImage?.name ? (
                  <Image
                    source={{ uri: fileImage?.uri }}
                    resizeMode="contain"
                    style={styles.image}
                    alt="Picture Report"
                  />
                ) : (
                  <View style={[styles.center, styles.flex_1]}>
                    <CameraReport />
                    <Text
                      font="montserrat-bold"
                      size={18}
                      color={Colors.text}
                      style={{ marginTop: 40 * scaleH }}
                    >
                      {t('ride.uploadReport')}
                    </Text>
                  </View>
                )}
              </TouchableOpacity>
              {errorForm?.image && !fileImage && (
                <Text
                  color={Colors.red1000}
                  font="montserrat-medium"
                  size={14}
                  style={{ marginTop: 4 * scaleH }}
                >
                  {t(errorForm?.image)}
                </Text>
              )}
              <View style={styles.center}>
                <Button
                  colorTitle={Colors.white}
                  uppercase
                  title={t('button.submit')}
                  customContainer={styles.button}
                  disabled={postReportResult?.isLoading}
                  isLoading={postReportResult?.isLoading}
                  onPress={onSubmit}
                />
              </View>
            </View>
          </BottomSheetScrollView>
          <OptionCameraSheet
            chooseFile={chooseFile}
            handleCamera={handleCamera}
            title={t('profileSetting.selectFile')}
            optionCamera={optionCamera}
            setOptionCamera={setOptionCamera}
            t={t}
          />
        </BottomSheetModal>
      </>
    )
  }
)

const styles = StyleSheet.create({
  closeIcon: {
    position: 'absolute',
    borderRadius: 100,
    top: 0,
    right: 0,
    padding: 11 * scaleH,
    backgroundColor: Colors.border,
  },
  uploadPicture: {
    borderColor: Colors.borderUploadPicture,
    borderWidth: 3 * scaleH,
    height: 313 * scaleH,
    borderRadius: 8 * scaleH,
    flex: 1,
    marginTop: 8 * scaleH,
  },
  button: {
    backgroundColor: Colors.lightBlue,
    borderRadius: 24 * scaleW,
    width: 236 * scaleW,
    marginTop: 40 * scaleH,
    marginBottom: 20 * scaleH,
    height: 50 * scaleH,
  },
  bottomModal: {
    paddingHorizontal: 16,
    flex: 1,
  },
  bottomModalIndicator: {
    display: 'none',
  },
  pb_4: {
    paddingBottom: 16 * scaleH,
  },
  image: {
    flex: 1,
    marginHorizontal: 16 * scaleW,
  },
  bottomSheetTextInput: {
    flex: 1,
    fontFamily: 'Montserrat-Medium',
    fontSize: 14 * scaleH,
    marginTop: 8 * scaleH,
    color: Colors.text,
  },
  boxTitle: {
    padding: 16 * scaleH,
    borderWidth: 1,
    borderRadius: 8 * scaleH,
    marginTop: 12 * scaleH,
    borderColor: Colors.grey800,
  },
  hstack: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  gap_1: {
    gap: 4 * scaleH,
  },
  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  flex_1: {
    flex: 1,
  },
  boxIcon: {
    borderRadius: 82 / 2,
    width: 82,
    height: 82,
  },
  report: {
    paddingHorizontal: 16 * scaleW,
    paddingVertical: 16 * scaleH,
    borderWidth: 1,
    borderRadius: 8 * scaleH,
    marginTop: 12 * scaleH,
    borderColor: Colors.grey800,
  },
})
