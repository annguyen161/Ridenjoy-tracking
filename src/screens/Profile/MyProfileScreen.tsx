import React, { useCallback, useEffect, useRef, useState } from 'react'
import {
  ActivityIndicator,
  Dimensions,
  Keyboard,
  Platform,
  TouchableWithoutFeedback,
} from 'react-native'
import { Box, Center, Pressable, VStack } from 'native-base'
import { useTranslation } from 'react-i18next'
import { launchCamera, launchImageLibrary } from 'react-native-image-picker'
import { PERMISSIONS, RESULTS, request } from 'react-native-permissions'
import DateTimePicker from '@react-native-community/datetimepicker'
import { useDispatch, useSelector } from 'react-redux'
import FastImage from 'react-native-fast-image'
import {
  SafeAreaViewCustom,
  Button,
  SelectCustom,
  Text,
  ModalCustom,
  InputField,
} from '../../components'
import { HeaderProfileSetting } from './components/HeaderProfileSetting'
import { Colors } from '../../theme/Variables'
import {
  height_screen,
  scaleH,
  scaleW,
  width_screen,
} from '../../ultis/Dimensions'
import { InputMyProfile } from './components/InputMyProfile'
import { RootStackScreenProps } from '../../../@types/navigation'
import { showSuccessToast, showToastError } from '../../ultis/toastUtil'
import { OptionCameraSheet } from './components/OptionCameraSheet'
import { FileImageType } from '../../../@types/type'
import {
  useDeleteFrameImageMutation,
  useVerifyEmailProfileMutation,
} from '../../services/modules/profile'
import { gender, revealAvt } from '../../ultis/Array'
import { formatDay } from '../../ultis/formatUtils'
import { handlePostAxios } from '../../ultis/AxiosUtils'
import { ApiRoutes } from '../../services/config'
import { logout, storeDataAuth } from '../../store/account'
import { accountSelector } from '../../store/selector/AccountSelector'
import OTPInputView from '@twotalltotems/react-native-otp-input'
import { EditFrame } from './components/EditFrame'
import { ResponseCode, SocketChannel } from '../../ultis/constantUtil'
import { socket } from '../../services/socket'
import ImageResizer from '@bam.tech/react-native-image-resizer'
import { useChangePasswordMutation } from '../../services/modules/auth'
import * as yup from 'yup'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { removeAccessTokenKey } from '../../ultis/LocalStorageUtils'
import { clearCart } from '../../store/cart'
import messaging from '@react-native-firebase/messaging'

type FormatValueToSubmitProps = {
  value: string | Date
  name: string
}

const MyProfileScreen = ({
  navigation,
  route,
}: RootStackScreenProps<'MyProfile'>) => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const [value, setValue] = useState<string | Date | Number | undefined>(
    route?.params?.data
  )
  const [newEmail, setNewEmail] = useState<string>()
  const [optionCamera, setOptionCamera] = useState<boolean>(false)
  const [showModalOtp, setShowModalOtp] = useState<boolean>(false)
  const [fileImage, setFileImage] = useState<FileImageType | undefined>()
  const [frameImage, setFrameImage] = useState<FileImageType | undefined>()
  const [showDate, setShowDate] = useState<boolean>(false)
  const [error, setError] = useState<string>()
  const [otp, setOTP] = useState<string>()
  const [loading, setLoading] = useState<boolean>(false)
  const [showEditFrame, setShowEditFrame] = useState<boolean>(false)
  const [verifyOtp, verifyOtpResult] = useVerifyEmailProfileMutation()
  const account = useSelector(accountSelector)
  const otpRef = useRef<OTPInputView>(null)
  const [deleteFrameImage] = useDeleteFrameImageMutation()
  const [changePassword, changePasswordResult] = useChangePasswordMutation()
  const schema = yup.object().shape({
    old_password: yup
      .string()
      .required('error.errorRequiredCurrentPass')
      .min(8, 'error.errorLengthPass'),
    new_password: yup
      .string()
      .required('error.errorRequiredNewPass')
      .min(8, 'error.errorLengthPass'),
    confirm_password: yup
      .string()
      .required('error.errorRequiredConfirmPass')
      .oneOf([yup.ref('new_password'), null], 'error.errorConfirmPass'),
  })
  const { control, handleSubmit } = useForm({
    resolver: yupResolver(schema),
  })

  const onSubmit = async (data: any) => {
    try {
      setLoading(true)
      Keyboard.dismiss()
      await changePassword({
        old_password: data['old_password'],
        new_password: data['new_password'],
        confirm_password: data['confirm_password'],
      })
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (changePasswordResult.isSuccess) {
      removeAccessTokenKey()
      messaging().deleteToken()
      Promise.all([dispatch(logout()), dispatch(clearCart())])
      navigation.reset({
        index: 0,
        routes: [{ name: 'SignIn' }],
      })
    }
  }, [changePasswordResult])

  useEffect(() => {
    if (verifyOtpResult.isSuccess) {
      dispatch(
        storeDataAuth({
          token: account?.token,
          ...verifyOtpResult?.data?.content,
        })
      )
      setShowModalOtp(false)
      showSuccessToast({
        title: t('toast.success'),
        message: t('success.verifyOtpSuccess'),
      })
      navigation.goBack()
    }
  }, [verifyOtpResult])

  const handleCamera = () => {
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
  }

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
            setOptionCamera(false)
          })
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
          width_image * (res?.assets?.[0]?.height! / res?.assets?.[0]?.width!),
          'JPEG',
          90,
          0,
          null,
          false,
          {
            mode: 'cover',
          }
        ).then((response) => {
          setFileImage({ type: res?.assets?.[0]?.type, ...response })
        })
      }
      setOptionCamera(false)
    })
  }

  const onChangeDate = async (
    { type }: { type: string },
    currentDate: Date
  ) => {
    if (Platform.OS === 'android') {
      setShowDate(false)
      if (type === 'set') {
        setValue(currentDate)
      }
    } else {
      setValue(currentDate)
    }
  }

  const formatValueToSubmit = ({ value, name }: FormatValueToSubmitProps) => {
    return {
      username: value,
      gender: value,
      date_of_birth: formatDay(value),
      privacy: value,
      reveal_avt: Number(value),
    }[name]
  }

  const handleChangeEmail = async () => {
    Keyboard.dismiss()
    setLoading(true)
    const formData = new FormData()
    formData.append('_method', 'PUT')
    formData.append('email', newEmail)
    await handlePostAxios({
      url: `${process.env.API_URL}${ApiRoutes.UPDATE_PROFILE}`,
      token: account?.token as string,
      data: formData,
      handleSuccess: () => {
        setShowModalOtp(true)
        setLoading(false)
      },
      handleError: () => {
        setLoading(false)
        showToastError({
          title: t('toast.failed'),
          message: t('error.errorUpdateProfile'),
        })
      },
    })
  }

  const handleSaveChangeProfile = useCallback(async () => {
    Keyboard.dismiss()
    if (route?.params?.data !== value || fileImage?.uri || frameImage?.uri) {
      setLoading(true)
      const formData = new FormData()
      formData.append('_method', 'PUT')
      route?.params?.name !== 'photo' &&
        formData.append(
          route?.params?.name,
          formatValueToSubmit({
            name: route?.params?.name,
            value: value as string | Date,
          })
        )

      fileImage?.uri &&
        formData.append('profile_image', {
          fileName: fileImage?.fileName,
          uri: fileImage?.uri,
          type: fileImage?.type,
          name: 'avatar',
        })

      frameImage?.uri &&
        formData.append('frame', {
          fileName: frameImage?.fileName,
          uri: frameImage?.uri,
          type: frameImage?.type,
          name: 'frameImage',
        })

      await handlePostAxios({
        url: `${process.env.API_URL}${ApiRoutes.UPDATE_PROFILE}`,
        data: formData,
        token: account?.token as string,
        handleSuccess: async (result) => {
          if (!frameImage?.uri && fileImage?.uri) {
            try {
              const resultDeleteFrameImage = await deleteFrameImage().unwrap()
              dispatch(
                storeDataAuth({
                  ...result?.data?.content,
                  frame:
                    resultDeleteFrameImage?.response_code ===
                    ResponseCode.DEFAULT_200
                      ? null
                      : result?.data?.content?.frame,
                })
              )
            } catch {
              showToastError({
                title: t('toast.failed'),
                message: t('error.errorUpdateProfile'),
              })
            }
          } else {
            dispatch(
              storeDataAuth({
                ...result?.data?.content,
              })
            )
          }
          setLoading(false)
          showSuccessToast({
            title: t('toast.success'),
            message: t('success.updateProfileSuccess'),
          })
          socket.emit(SocketChannel.LOCATION, {
            data: {
              user_id: account?.id,
              current_position: [
                result?.data?.content?.current_position?.[0],
                result?.data?.content?.current_position?.[1],
              ],
              mode: result?.data?.content?.mode,
            },
          })
          navigation.goBack()
        },
        handleError: (err) => {
          setLoading(false)
          showToastError({
            title: t('toast.failed'),
            message: t('error.errorUpdateProfile'),
          })
        },
      })
    } else if (!value) {
      setError('error.errorThisFieldRequired')
    }
  }, [fileImage, frameImage, value])

  const handleSubmitOTP = () => {
    Keyboard.dismiss()
    verifyOtp({
      identity: newEmail as string,
      otp: otp as string,
      identity_type: 'email',
    })
  }

  useEffect(() => {
    if (showModalOtp) {
      setTimeout(() => otpRef?.current?.focusField(0), 250)
    } else {
      otp && setOTP('')
    }
  }, [showModalOtp])

  return (
    <>
      {loading && (
        <Center
          position="absolute"
          w={width_screen}
          h="full"
          bgColor="rgba(0,0,0,.5)"
          zIndex={100}
        >
          <ActivityIndicator size="large" color={Colors.white} />
        </Center>
      )}
      <SafeAreaViewCustom
        styleView={{
          backgroundColor:
            Colors[route?.params?.name === 'photo' ? 'text' : 'white'],
        }}
      >
        <HeaderProfileSetting
          t={t}
          onPressBack={navigation.goBack}
          hideButton={
            route?.params?.name === 'email' ||
            route?.params?.name === 'password'
          }
          fill={route?.params?.name === 'photo' ? Colors.white : Colors.text}
          titleColor={
            route?.params?.name === 'photo' ? Colors.white : Colors.text
          }
          title={
            {
              photo: 'profileSetting.profilePhoto',
              username: 'profile.name',
              gender: 'profileSetting.gender',
              date_of_birth: 'profileSetting.birthday',
              email: 'profileSetting.replaceEmail',
              password: 'profile.changePassword',
              address: 'profile.address',
              privacy: 'profileSetting.privacy',
              reveal_avt: 'profileSetting.privacy',
              batteryOptimization: 'profileSetting.batteryOptimization',
            }[route?.params?.name] as string
          }
          onPressSave={handleSaveChangeProfile}
        />
        {
          <VStack
            pt={30}
            bgColor={
              route?.params?.name === 'photo' ? Colors.text : Colors.bgGray
            }
            flex={route?.params?.name === 'photo' ? 0 : 1}
          >
            {
              {
                photo: (
                  <FastImage
                    source={{
                      uri:
                        frameImage?.uri ||
                        fileImage?.uri ||
                        route?.params?.photo,
                      cache: FastImage.cacheControl.immutable,
                    }}
                    resizeMode={FastImage.resizeMode.contain}
                    style={{
                      height: 375 * scaleH,
                      width: width_screen,
                    }}
                  />
                ),
                username: (
                  <InputMyProfile
                    t={t}
                    name={route?.params?.name}
                    value={value as string}
                    onChange={setValue as () => void}
                    error={error as string}
                  />
                ),
                gender: (
                  <SelectCustom
                    t={t}
                    placeholder="profileSetting.placeholderGender"
                    data={gender}
                    error={error}
                    setError={setError}
                    value={value as string}
                    setValue={setValue}
                  />
                ),
                // privacy: (
                //   <SelectCustom
                //     t={t}
                //     placeholder=""
                //     data={privacy}
                //     error={error}
                //     setError={setError}
                //     value={value as string}
                //     setValue={setValue}
                //   />
                // ),
                date_of_birth: (
                  <>
                    <Pressable
                      w={width_screen}
                      shadow="3"
                      bgColor="white"
                      px="5"
                      py="2.5"
                      onPress={() => setShowDate(!showDate)}
                    >
                      <Text font="montserrat-medium">
                        {value
                          ? formatDay(value as Date)
                          : t('profileSetting.placeholderDob')}
                      </Text>
                    </Pressable>
                    {error && (
                      <Text
                        color={Colors.error}
                        style={{ marginTop: 10, marginLeft: 10 }}
                      >
                        {t(error as any)}
                      </Text>
                    )}
                    {showDate && (
                      <DateTimePicker
                        testID="dateTimePicker"
                        value={value ? new Date(value) : new Date()}
                        mode="date"
                        onChange={onChangeDate}
                        display="spinner"
                        positiveButton={{
                          label: t('button.choose'),
                          textColor: Colors.text,
                        }}
                        negativeButton={{
                          label: t('button.cancel'),
                          textColor: Colors.text,
                        }}
                      />
                    )}
                  </>
                ),
                email: (
                  <VStack px="5" space="5">
                    <VStack space="2.5">
                      <Text color={Colors.textGray}>
                        {t('profileSetting.currentEmailIs')}{' '}
                        <Text color={Colors.red1000}>
                          {value?.toString().toUpperCase()}
                        </Text>
                      </Text>
                      <Text color={Colors.red1000}>
                        {t('profileSetting.descriptionReplaceEmail')}
                      </Text>
                    </VStack>
                    <InputMyProfile
                      t={t}
                      name={route?.params?.name}
                      value={newEmail as string}
                      onChange={setNewEmail as () => void}
                      error={error as string}
                    />
                    <Center>
                      <Button
                        colorTitle={Colors.white}
                        title={t('button.submit')}
                        width={180 * scaleW}
                        customContainer={{
                          backgroundColor: Colors.green1000,
                          borderRadius: 10 * scaleW,
                        }}
                        onPress={handleChangeEmail}
                      />
                    </Center>
                  </VStack>
                ),
                password: (
                  <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
                    <Box bgColor={Colors.bgGray} pt="5" height="full">
                      <VStack mt="1" space="6" mx="5">
                        {changePasswordResult.isError && (
                          <Text color={Colors.error} size={20}>
                            {changePasswordResult.error?.data?.message}
                          </Text>
                        )}
                        <InputField
                          name="old_password"
                          control={control}
                          color={Colors.black}
                          iconColor={Colors.black}
                        />
                        <InputField
                          name="new_password"
                          control={control}
                          color={Colors.black}
                          iconColor={Colors.black}
                        />
                        <InputField
                          name="confirm_password"
                          control={control}
                          color={Colors.black}
                          iconColor={Colors.black}
                        />
                        <Button
                          colorTitle={Colors.white}
                          title={t('button.submit') as string}
                          customContainer={{
                            backgroundColor: Colors.success,
                            borderRadius: 28 * scaleW,
                            marginTop: 20 * scaleH,
                          }}
                          onPress={handleSubmit(onSubmit)}
                        />
                      </VStack>
                    </Box>
                  </TouchableWithoutFeedback>
                ),
                bike_name: (
                  <SelectCustom
                    t={t}
                    placeholder="profileSetting.placeholderBikeModel"
                    data={[]}
                    error={error}
                    setError={setError}
                    value={value as string}
                    setValue={setValue}
                  />
                ),
                reveal_avt: (
                  <SelectCustom
                    t={t}
                    placeholder=""
                    data={revealAvt}
                    error={error}
                    setError={setError}
                    value={value as string}
                    setValue={setValue}
                  />
                ),
              }[route?.params?.name]
            }
          </VStack>
        }
        {route?.params?.name === 'photo' && (
          <Center px="20">
            <Button
              colorTitle={Colors.white}
              title={t('button.edit')}
              customContainer={{
                borderWidth: 1,
                borderColor: Colors.white,
                borderRadius: 28 * scaleW,
                marginTop: 20,
              }}
              height={50 * scaleH}
              onPress={() => setOptionCamera(true)}
            />
            <Button
              colorTitle={Colors.white}
              title={t('button.addFrame')}
              customContainer={{
                backgroundColor: Colors.green1000,
                borderRadius: 28 * scaleW,
                marginTop: 20,
              }}
              height={50 * scaleH}
              onPress={() => setShowEditFrame(true)}
            />
          </Center>
        )}
        <OptionCameraSheet
          chooseFile={chooseFile}
          handleCamera={handleCamera}
          title={t('profileSetting.selectFile')}
          optionCamera={optionCamera}
          setOptionCamera={setOptionCamera}
          t={t}
        />

        {showModalOtp && (
          <ModalCustom
            open={showModalOtp}
            onClose={() => setShowModalOtp(false)}
            close
          >
            {verifyOtpResult.isLoading && (
              <Center
                position="absolute"
                w="100%"
                h={height_screen}
                zIndex={10}
                bgColor="rgba(255,255,255,.5)"
              >
                <ActivityIndicator size="large" color={Colors.text} />
              </Center>
            )}
            <Center w="100%">
              <VStack space="5" alignItems="center" w="100%">
                <Text font="montserrat-bold" size={22} color={Colors.text}>
                  {t('auth.mailboxVerification')}
                </Text>
                <OTPInputView
                  autoFocusOnLoad={false}
                  style={{
                    width: '100%',
                    height: 100 * scaleH,
                  }}
                  ref={otpRef}
                  onCodeChanged={(code) => setOTP(code)}
                  pinCount={4}
                  code={otp}
                  codeInputFieldStyle={{
                    height: 58 * scaleH,
                    width: 58 * scaleH,
                    borderRadius: 12 * scaleH,
                    fontSize: 24 * scaleH,
                    fontFamily: 'Montserrat-Medium',
                    color: Colors.text,
                  }}
                  selectionColor={Colors.green1000}
                  codeInputHighlightStyle={{ borderColor: Colors.green1000 }}
                />
                <Text color={Colors.text} center>
                  {t('auth.descriptionMailboxVerification')}
                </Text>

                {verifyOtpResult?.isError && (
                  <Text color={Colors.error}>
                    {verifyOtpResult?.error?.data?.message}
                  </Text>
                )}
                <Button
                  disabled={otp?.length !== 4}
                  titleSize={16}
                  colorTitle={Colors.white}
                  title={t('button.submit') as string}
                  customContainer={{
                    backgroundColor:
                      otp?.length === 4 ? Colors.green1000 : Colors.grey800,
                    borderRadius: 20 * scaleW,
                  }}
                  onPress={handleSubmitOTP}
                />
              </VStack>
            </Center>
          </ModalCustom>
        )}
        {showEditFrame && (
          <EditFrame
            t={t}
            setShowEditFrame={setShowEditFrame}
            setFrameImage={setFrameImage}
            image={fileImage?.uri ?? (account?.profile_image as string)}
          />
        )}
      </SafeAreaViewCustom>
    </>
  )
}

export default MyProfileScreen
